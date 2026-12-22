"""Enrich recent SH recruitment notices before HOME rendering. Fail closed."""
import re, json, subprocess, tempfile
from datetime import date
from pathlib import Path
from urllib.parse import urljoin, urlsplit, parse_qs
from urllib.request import build_opener, HTTPRedirectHandler
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from sh_application_contract import guarded_notice, non_recruitment

class Detail(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.parts, self.files, self.text = [], [], []
        self.link = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'td' and (self.depth or 'cont' in a.get('class','').split()):
            self.depth += 1
        if self.depth and tag in ('br','p','tr','li','div'):
            self.parts.append('\n')
        if tag == 'a':
            self.link = a.get('href','')
            self.label = a.get('title','')
    def handle_data(self, data):
        self.text.append(data)
        if self.depth:
            self.parts.append(data)
        if self.link:
            self.label += data
    def handle_endtag(self, tag):
        if tag == 'td' and self.depth:
            self.depth -= 1
            self.parts.append(' ')
        if tag == 'a' and self.link:
            if re.search(r'공고.*\.pdf',self.label,re.I) and not re.search('양식|서식|이전글|다음글',self.label):
                self.files.append(self.link)
            self.link = None

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None

def read(url, limit):
    u = urlsplit(url)
    if u.scheme!='https' or u.netloc not in ('www.i-sh.co.kr','i-sh.co.kr') or not u.path.startswith('/main/'):
        raise ValueError('invalid source')
    with build_opener(NoRedirect).open(url, timeout=6) as f:
        b = f.read(limit+1)
        if len(b)>limit: raise ValueError('size')
        return b

def sources(item):
    url = item['url']
    if 'SH:seq:'+parse_qs(urlsplit(url).query)['seq'][0]!=item['id']: return
    d = Detail()
    d.feed(read(url,3000000).decode('utf8'))
    clean = lambda s: re.sub(r'\W|NEW','',s)
    title = clean(item['title'])
    if len(title)<8 or title not in clean(''.join(d.text)): return
    yield '공고 본문', ''.join(d.parts)
    for link in list(dict.fromkeys(d.files))[:2]:
        pdf = urljoin(url, link)
        if not re.search(r'down|\.pdf$',urlsplit(pdf).path,re.I): continue
        try:
            data = read(pdf,24000000)
            if not data.startswith(b'%PDF'): continue
            with tempfile.TemporaryFile() as out:
                subprocess.run(['pdftotext','-layout','-f','1','-l','60','-','-'],input=data,stdout=out,timeout=10,check=True)
                out.seek(0)
                for n,page in enumerate(out.read(3000000).decode('utf8','ignore').split('\f'),1):
                    yield '모집공고 PDF '+str(n)+'쪽',page
        except Exception as exc:
            print(item['id'],'attachment unavailable',type(exc).__name__)

DAY = r'(20\d\d)[.년/-]\s*(\d{1,2})[.월/-]\s*(\d{1,2})[.일]?\s*(?:\([월화수목금토일]\))?\s*'
TIME = r'(?:(\d{1,2}):(\d{2}))?'
PERIOD = re.compile(r'(?:(인터넷|방문|온라인|모바일|[1-9]순위)\s*)?(?:청약\s*)?(?:신청|접수)\s*(?:기간|일정)\s*[:：]?\s*'+DAY+TIME+r'\s*[~∼～]\s*'+DAY+TIME+r'\s*(?:까지)?')
FIELDS = {'공급 규모':r'(?:총\s*)?공급(?:규모|호수|세대수|물량)\s*[:：]?\s*(?:총\s*)?[\d,]+\s*(?:호|세대)',
          '신청 방법':r'(?:청약\s*)?(?:신청|접수)\s*방법\s*[:：]\s*.{3,125}',
          '제출 서류':r'(?:공통\s*)?(?:제출|구비)\s*서류\s*[:：]\s*.{3,125}'}

def extract(item, pages):
    facts, periods = {}, {}
    for source, body in pages:
        for raw in body.splitlines():
            line = ' '.join(raw.split()).lstrip('•○□▪■-▶※ ')
            if not line or len(line)>155: continue
            for key, pattern in FIELDS.items():
                if re.fullmatch(pattern,line) and not re.search('예비|변경 전|종전|취소|@|010-',line):
                    facts.setdefault(key,{}).setdefault(line,source)
            m = PERIOD.fullmatch(line)
            if not m: continue
            label,y,m1,d,h,t,Y,M,D,H,T = m.groups()
            try:
                start,end = date(int(y),int(m1),int(d)),date(int(Y),int(M),int(D))
                if not date.fromisoformat(item['published_at'])<=start<=end: continue
                if bool(h)!=bool(H): continue
                w = dict(label=label or '신청 접수', start=str(start),end=str(end),precision='date',conditional=False,restricted=bool(label))
                if h:
                    if max(int(h),int(H))>23 or max(int(t),int(T))>59: continue
                    w.update(start_at=f'{start}T{int(h):02}:{t}:00+09:00',end_at=f'{end}T{int(H):02}:{T}:00+09:00',precision='minute')
                    if w['start_at']>=w['end_at']: continue
                periods.setdefault(tuple(w.values()),(w,line,source))
            except (ValueError,KeyError,TypeError): continue
    result = {k:[next(iter(v)),next(iter(v.values()))] for k,v in facts.items() if len(v)==1}
    if periods and not guarded_notice(item) and item.get('schedule_type')=='unknown':
        for n,(_,line,source) in enumerate(periods.values(),1):
            result['접수 일정 '+str(n)] = [line,source]
    if result: item['sh_details'] = result
    if len(periods)==1 and item.get('schedule_type')=='unknown' and not guarded_notice(item):
        w,line,source = next(iter(periods.values()))
        if w['restricted'] or not item.get('published_at') or re.search('정정|변경|취소',item['title']): return
        pdf = source.startswith('모집공고 PDF')
        item.update(schedule_type='windows',application_windows=[w],schedule_note=source,
                    schedule_source='verified_official_pdf' if pdf else 'official_detail_html',
                    schedule_evidence=dict(url=item['url'],excerpt=line,source=source))

def update(item):
    try:
        extract(item,sources(item))
        print(item['id'],list(item.get('sh_details',{})),item.get('schedule_type'))
    except Exception as exc:
        print(item.get('id'),'detail unavailable',type(exc).__name__)


# Portal sequence numbers change when new notices arrive. Resolve by SH ID each run.
from html import unescape
from datetime import datetime
from sh_application_contract import normalize_sh

PORTAL = 'https://housing.seoul.go.kr/site/main/sh/publicLease/'

def portal_read(path):
    with build_opener(NoRedirect).open(PORTAL+path, timeout=10) as response:
        data = response.read(4000001)
        if len(data)>4000000:
            raise ValueError('portal response too large')
        return data.decode('utf-8')

def plain(raw):
    return ' '.join(unescape(re.sub(r'<[^>]*>', ' ', raw)).split())

def identity(s):
    return re.sub(r'[\W_]+', '', re.sub(r'^\s*NEW\s*', '', s))

def portal_index(raw, page):
    for row in re.findall(r'<tr\b[^>]*>(.*?)</tr>',raw,re.I|re.S):
        sh = re.search(r'https://www\.i-sh\.co\.kr/main/[^"\s]*?/view\.do\?seq=(\d+)"',row)
        slot = re.search(r'/site/main/sh/publicLease/view\?seq=(\d+)&',row)
        cells = re.findall(r'<td\b[^>]*>(.*?)</td>',row,re.I|re.S)
        if sh and slot and len(cells)>=4:
            yield 'SH:seq:'+sh[1], (identity(plain(cells[2])),plain(cells[3]),
                f'view?cp={page}&seq={slot[1]}&supplyType=publicLease')

PD = r'20\d\d[.년/-]\d{1,2}[.월/-]\d{1,2}[.일]?(?:\([월화수목금토일]\))?'
PT = r'\d{1,2}:\d\d'
RANGE = re.compile(r'('+PD+r')('+PT+r')[~∼～]('+PD+r')?('+PT+r')')

def portal_day(value):
    return date(*map(int,re.findall(r'\d+',value))).isoformat()

def portal_parse(item, path, raw):
    text = plain(raw)
    header,sep,body = text.partition('상세 정보')
    title = re.search(r'제목\s*(.*?)\s*공고일\s*20\d\d-',header)
    if not sep or not title or identity(title[1])!=identity(item['title']): return
    compact = re.sub(r'\s+', '',body)
    published = re.search(r'모집공고일[:：]('+PD+')',compact)
    if not published or portal_day(published[1])!=item.get('published_at'): return
    if guarded_notice(item) or re.search('정정|변경|취소',item['title']): return
    facts = {}
    for key,pattern in [
        ('공급 규모',r'공급호수[:：](?:총)?[\d,]+(?:세대|호)(?:\(예비입주자(?:모집)?포함\))?'),
        ('서류심사',r'서류심사대상자발표[:：]'+PD+PT+r'(?:이후)?'),
        ('서류 제출',r'서류심사대상자서류제출기간[:：]'+PD+r'[~∼～]'+PD+r'(?:\(등기우편접수만인정)?'),
        ('당첨 발표',r'당첨자발표[:：]'+PD+PT+r'(?:이후)?')]:
        match = re.search(pattern,compact)
        if match:
            line = re.split('[:：]',match[0],1)[1].replace('(등기우편접수만인정',' · 등기우편만 인정')
            line = re.sub(r'\)(?=\d)',') ',line).replace('~',' ~ ')
            line = line.replace('예비입주자모집포함','예비입주자 모집 포함').replace('예비입주자포함','예비입주자 포함').replace('이후',' 이후').replace('총','총 ')
            facts[key] = [key+' · '+line,'서울주거포털']
    block = re.search(r'(?:청약)?(?:신청|접수)(?:일정|기간)[:：]?(.*?)(?=■|$)',compact)
    if block:
        section = block[1].split('※')[0].split('→')[0]
        chunks = [s for s in re.split(r'[○Ο●]',section) if re.search(r'\d',s)]
        windows = []
        for chunk in chunks:
            m = re.fullmatch(r'(?:\[([^\]]{1,24})\])?'+RANGE.pattern+r'(?:\(12:00[~∼～]13:00점심시간제외\))?',chunk)
            if not m: break
            label,d1,t1,d2,t2 = m.groups()
            label = label or '청약 접수'
            start,end = portal_day(d1),portal_day(d2 or d1)
            a,b = start+'T'+t1.zfill(5)+':00+09:00',end+'T'+t2.zfill(5)+':00+09:00'
            if start<item['published_at'] or datetime.fromisoformat(a)>=datetime.fromisoformat(b): break
            later = '순위' in label and label!='1순위'
            windows.append(dict(label=label,start=start,end=end,start_at=a,end_at=b,
                precision='minute',conditional=later,restricted='방문' in label,
                condition='선순위 접수 결과와 후순위 접수 가능 여부를 SH에서 확인' if later else ''))
        else:
            if windows and len(windows)==len(RANGE.findall(section)) and not item.get('application_windows'):
                notes = []
                if '인터넷및방문' in block[1]: notes.append('인터넷·방문 청약')
                if '점심시간제외' in section: notes.append('점심시간 12~13시 제외')
                if '방문청약은인터넷신청이어려운중증장애인등' in compact:
                    notes.append('방문은 인터넷 신청이 어려운 중증장애인 등으로 제한')
                candidate = dict(item,schedule_type='windows',application_windows=windows,
                    schedule_source='verified_application_windows',schedule_note=' · '.join(notes),
                    schedule_evidence=dict(kind='seoul_housing_portal',url=PORTAL+path,
                        official_url=item['url'],notice_id=item['id'],excerpt=section[:500]))
                if normalize_sh(candidate).get('schedule_type')=='windows':
                    item.update(candidate)
    if facts:
        item.setdefault('sh_details',{}).update(facts)

def supplement(items, read_page=portal_read):
    pending = {i['id']:i for i in items if normalize_sh(i).get('schedule_type')=='unknown'
               and not non_recruitment(i) and not guarded_notice(i)}
    for page in range(1,4):
        if not pending: break
        try:
            entries = list(portal_index(read_page('list?cp='+str(page)),page))
        except Exception as exc:
            print('::warning::SH portal list unavailable',type(exc).__name__)
            break
        for key,(title,day,path) in entries:
            i = pending.get(key)
            if not i or identity(i['title'])!=title or i.get('published_at')!=day: continue
            if parse_qs(urlsplit(i.get('url') or '').query).get('seq') != [key.split(':')[-1]]: continue
            try:
                portal_parse(i,path,read_page(path))
                if normalize_sh(i).get('schedule_type')=='windows':
                    print('SH portal verified',key,len(i['application_windows']))
                    del pending[key]
            except Exception as exc:
                print('SH portal detail unavailable',key,type(exc).__name__)
    for key in pending: print('::warning::SH schedule unresolved before editorial review',key)

if __name__=='__main__':
    path = Path('.cache-home-stats/public_housing_notices.json')
    data = json.loads(path.read_text())
    selected = [x for x in data['items'] if str(x.get('id')).startswith('SH:seq:') and not non_recruitment(x)]
    with ThreadPoolExecutor(max_workers=2) as pool:
        list(pool.map(update,sorted(selected,key=lambda x:x.get('published_at') or '',reverse=True)[:8]))
    supplement(selected)
    path.write_text(json.dumps(data,ensure_ascii=False))
