"""Generate crawlable notice links after the housing quality gate."""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
from html import escape, unescape
import json,re
from xml.etree import ElementTree as ET

root=Path('public-housing')
today=datetime.now(ZoneInfo('Asia/Seoul')).date().isoformat()
origin='https://rent-check.kr'
main=root/'sitemap.xml'
archive=root/'notices/archive.xml'
feed={x['route']:x for x in json.loads((root/'current.json').read_text())['items']}
maps=[main]+([archive] if archive.exists() and '<!-- split-notices -->' in main.read_text() else [])
urls=dict.fromkeys(n.text for p in maps for n in ET.parse(p).findall('.//{*}loc'))
mods={n.find('{*}loc').text:n.findtext('{*}lastmod') for p in maps for n in ET.parse(p).getroot()}
rows=[]
old=set()
# Final application dates from the archived ranking tables (not announcement dates).
ends={'sh-310673':'2026-10-08','shyouth-2722eda65475422215a2':'2026-09-17','sh-310041':'2026-10-08','sh-313843':'2026-12-16'}
for url in urls:
 route=url.removeprefix(origin)
 if not re.fullmatch('/public-housing/notices/[a-zA-Z0-9_-]+/',route):continue
 page=Path(route[1:])/'index.html'
 body=page.read_text()
 if 'noindex' in body.lower() or ('href="'+url+'"') not in body:
  raise ValueError('Check notice canonical and robots '+route)
 x=feed.get(route,{})
 title=x.get('title') or unescape(re.search('<h1[^>]*>(.*?)</h1>',body,re.S)[1])
 def day(label):
  m=re.search(label+r'</span><strong>(\d+)년 (\d+)월 (\d+)일',body)
  return '%04d-%02d-%02d'%tuple(map(int,m.groups())) if m else ''
 pub=x.get('published_at') or day('공고일')
 ranges=[(w['start'],w['end']) for w in x.get('application_windows') or []]
 if not ranges:
  a=x.get('application_start') or day('신청 시작')
  b=x.get('deadline') or day('신청 마감') or ends.get(page.parent.name,'')
  if b:ranges=[(a,b)]
 live=sorted((a,b) for a,b in ranges if b>=today and a)
 if live:
  a,b=live[0]
  rank=0 if a<=today else 1
  label=('접수 기간 · ' if rank==0 else '접수 예정 · ')+a[5:].replace('-','/')+'~'+b[5:].replace('-','/')
 elif ranges and max(b for a,b in ranges)<today:
  old.add(url)
  rank,label=3,'마감'
 else:
  rank,label=2,('상시모집 · 모집 여부 확인' if '정해진 최종 마감일 없음' in body else '일정 확인')
 rows.append((rank,live[0][0] if live else '',pub,route,escape(title),label))
rows.sort(key=lambda r:(r[2],r[3]),reverse=True)
rows.sort(key=lambda r:r[:2])
def links(group):
 return ''.join(f'<a style="display:block;padding:9px 0;border-bottom:1px solid #8883;color:inherit;line-height:1.55;overflow-wrap:anywhere" href="{r}"><small>{l if k<2 else p+" · "+l}</small><br><strong>{t}</strong></a>' for k,_,p,r,t,l in group)
def replace(path,name,content,anchor):
 s=path.read_text()
 start,end=f'<!-- {name}:start -->',f'<!-- {name}:end -->'
 block=start+content+end
 if start in s:
  assert s.count(start)==s.count(end)==1
  s=s.split(start)[0]+block+s.split(end)[1]
 else:
  assert anchor in s
  s=s.replace(anchor,block+anchor,1)
 path.write_text(s)
active=[r for r in rows if r[0]<2]
pending=[r for r in rows if r[0]==2]
newest=sorted(active+[r for r in pending if r[2] and r[2]>=max((a[2] for a in active),default=today)],key=lambda r:r[2],reverse=True)
featured=active[:6]+[r for r in newest if r not in active[:6]][:2]
if len(featured)<8:featured+=[r for r in pending if r not in featured][:8-len(featured)]
home='<details style="margin:12px 0;font-size:15px"><summary style="cursor:pointer;font-weight:700">임대주택 신청 일정과 새 공고</summary>'+links(featured)+'</details>'
replace(Path('index.html'),'notice-links',home,'<div class="reading" id="insights">')
snapshot='<section data-snapshot><h2>신청 일정별 공고</h2>'+links(active)
for k,label in [(2,'일정 확인이 필요한 공고'),(3,'마감 공고 보관함')]:
 group=[r for r in rows if r[0]==k]
 snapshot+=f'<details><summary style="cursor:pointer;padding:12px 0">{label} ({len(group)})</summary>'
 for month in sorted({r[2][:7] for r in group},reverse=True):
  snapshot+='<details><summary style="cursor:pointer;padding:8px">'+(month or '공고일 확인')+'</summary>'+links([r for r in group if r[2][:7]==month])+'</details>'
 snapshot+='</details>'
replace(root/'index.html','listing',snapshot+'</section>','')
for row in active:
 others=[r for r in active if r[3]!=row[3] and r[4]!=row[4]]
 others.sort(key=lambda r:r[3].split('/')[-2].split('-')[0]!=row[3].split('/')[-2].split('-')[0])
 replace(Path(row[3][1:])/'index.html','more-notices','<section><h2>함께 볼 임대 공고</h2>'+links(others[:3])+'</section>' if others else '', '</main>')
for row in rows:
 if row[0]>=2:
  page=Path(row[3][1:])/'index.html'
  body=page.read_text()
  if '<!-- more-notices:start -->' in body:
   page.write_text(re.sub('<!-- more-notices:start -->.*?<!-- more-notices:end -->','',body,flags=re.S))
def entry(u):
 mod=mods.get(u) if '/notices/' in u else None
 if u.endswith(('/sh-315491/','/sh-315316/')):
  mod=max(mod or '', '2027-01-01')
 return '  <url><loc>'+escape(u)+'</loc>'+('<lastmod>'+mod+'</lastmod>' if mod else '')+'</url>\n'
for path,subset in [(archive,old),(main,set(urls)-old)]:
 assert subset
 path.write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(entry(u) for u in sorted(subset))+'</urlset>\n<!-- split-notices -->\n')
print('active, pending, closed',len(active),len(pending),len(old))
