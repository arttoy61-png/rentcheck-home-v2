import unittest
from enrich_sh_details import extract
from sh_application_contract import normalize_sh

class TestSH(unittest.TestCase):
    def test_fields(self):
        item = dict(id='SH:seq:999999',url='https://www.i-sh.co.kr/main/lay2/program/S1T294C295/www/brd/m_241/view.do?seq=999999',agency='SH',published_at='2026-12-21',title='테스트',schedule_type='unknown')
        extract(item,[('공고 본문','접수기간 : 2027.01.04 10:00 ~ 2027.01.06 17:00\n공급규모 : 총 25호\n신청방법 : 인터넷 청약'),('모집공고 PDF 2쪽','제출서류 : 가족관계증명서')])
        self.assertEqual(len(item['sh_details']),4)
        self.assertEqual(normalize_sh(item)['application_windows'][0]['end_at'],'2027-01-06T17:00:00+09:00')
    def test_no_guess(self):
        item = dict(id='SH:seq:999999',published_at='2026-12-21',title='테스트',schedule_type='unknown')
        extract(item,[('공고 본문','서류접수기간 : 2027.01.04 ~ 2027.01.06\n예비자 100명\n접수기간 2027.02.30 ~ 2027.03.04')])
        self.assertNotIn('sh_details',item)

class PortalTests(unittest.TestCase):
    def test_dynamic_slot(self):
        from enrich_sh_details import supplement
        url = 'https://www.i-sh.co.kr/main/lay2/program/S1T294C295/www/brd/m_241/view.do?seq=999999'
        base = dict(id='SH:seq:999999',url=url,title='테스트 임대 모집',published_at='2026-12-21',schedule_type='unknown')
        row = f'<tr><td>3</td><td>임대</td><td><!-- /site/main/sh/publicLease/view?seq=7&cp=1 -->테스트 임대 모집</td><td>2026-12-21</td><td><a href="{url}"></a></td></tr>'
        body = '제목 테스트 임대 모집 공고일 2026-12-18 상세 정보 ■ 모집공고일 : 2026.12.21. ■ 청약신청 일정 ○ [1순위] 2027.1.4. 10:00 ~ 2027.1.5. 17:00 ○ [2순위] 2027.1.6. 10:00 ~ 17:00 ■ 서류심사'
        def run(detail):
            item = base.copy()
            supplement([item],lambda path: row if path.startswith('list') else detail)
            return item
        ws = run(body)['application_windows']
        self.assertEqual(len(ws),2)
        self.assertTrue(ws[1]['conditional'])
        self.assertEqual(ws[1]['end_at'],'2027-01-06T17:00:00+09:00')
        for bad in [body.replace('테스트','다른'),body.replace('12.21','12.20'),body.replace('1.6. 10:00','1.6. 미정')]:
            self.assertNotIn('application_windows',run(bad))
