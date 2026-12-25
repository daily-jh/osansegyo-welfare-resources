import copy, csv, importlib.util, io, json, tempfile, unittest
from pathlib import Path

spec=importlib.util.spec_from_file_location('builder',Path(__file__).resolve().parents[1]/'scripts/build_data.py')
b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)

class Resources(unittest.TestCase):
    def setUp(self):
        self.original=b.ROOT
        scratch=self.original/'artifacts';scratch.mkdir(exist_ok=True)
        self.tmp=tempfile.TemporaryDirectory(dir=scratch);b.ROOT=Path(self.tmp.name)
        (b.ROOT/'data').mkdir();(b.ROOT/'docs').mkdir()
        for p in (self.original/'data').iterdir(): (b.ROOT/'data'/p.name).write_bytes(p.read_bytes())
        (b.ROOT/'docs/index.html').write_bytes((self.original/'docs/index.html').read_bytes())
    def tearDown(self): b.ROOT=self.original;self.tmp.cleanup()
    def change(self,name,fn):
        path=b.ROOT/'data'/name
        with path.open(encoding='utf-8-sig',newline='') as f: rows=list(csv.DictReader(f))
        fields=list(rows[0]);fn(rows)
        path.write_bytes(b.csv_bytes(rows,fields))
    def test_legacy_compatibility_and_ids(self):
        orgs,services,contacts,rounds,taxonomy=b.load()
        generated=b.generate();flat=list(csv.DictReader(io.StringIO(generated[b.ROOT/'docs/resources.csv'].decode('utf-8-sig'))))
        with (self.original/'data/resources.csv').open(encoding='utf-8-sig',newline='') as f: old=list(csv.DictReader(f))
        self.assertEqual(flat,old);self.assertTrue(orgs);self.assertTrue(services)
        registry=b.read_table('id-registry.csv',['org_id','legacy_hash'])
        self.assertTrue(set(r['org_id'] for r in registry).issubset(o['org_id'] for o in orgs))
        self.assertTrue(all(r['org_id']==r['legacy_hash'] for r in registry))
    def test_rename_preserves_id(self):
        old=b.load()[0][0]['org_id']
        self.change('organizations.csv',lambda rs:rs[0].update(기관명='변경된 기관명'))
        generated=b.generate()[b.ROOT/'docs/assets/data.js'].decode()
        self.assertIn('"id": "'+old+'"',generated)
    def test_invalid_reference_rejected(self):
        self.change('services.csv',lambda rs:rs[0].update(org_id='MISSING'))
        with self.assertRaises(ValueError):b.generate()
    def test_duplicate_id_rejected(self):
        self.change('services.csv',lambda rs:rs[1].update(service_id=rs[0]['service_id']))
        with self.assertRaises(ValueError):b.generate()
    def test_verified_requires_evidence(self):
        self.change('services.csv',lambda rs:rs[0].update(verification_status='확인완료',verified_on='',verification_method=''))
        with self.assertRaises(ValueError):b.generate()
    def test_unknown_tag_and_bad_date_rejected(self):
        self.change('services.csv',lambda rs:rs[0].update(tags_need='없는 분류'))
        with self.assertRaises(ValueError):b.generate()
        self.change('services.csv',lambda rs:rs[0].update(tags_need='',verified_on='2026-02-30'))
        with self.assertRaises(ValueError):b.generate()
    def test_invalid_contact_email_rejected(self):
        self.change('contacts.csv',lambda rs:rs[0].update(email='invalid-address'))
        with self.assertRaises(ValueError):b.generate()
    def test_contact_projection_preserves_primary_fields(self):
        result=b.generate()[b.ROOT/'docs/assets/data.js'].decode('utf-8')
        payload=json.loads(result.split('window.WELFARE_DATA = ',1)[1].rstrip(';\n'))
        contacts={c['owner_id']:c for c in b.load()[2] if c['note']=='대표전화'}
        for org in payload['organizations']:
            self.assertEqual(org['contact'],contacts[org['id']])
            self.assertEqual(org['phone'],org['contact']['phone'])
    def test_public_address_projection(self):
        orgs, services, contacts, rounds, taxonomy = b.load()
        expected={o['org_id']:o for o in orgs}
        generated=b.generate()
        payload=json.loads(generated[b.ROOT/'docs/assets/data.js'].decode('utf-8').split('window.WELFARE_DATA = ',1)[1].rstrip(';\n'))
        for item in payload['organizations']:
            source=expected[item['id']]
            self.assertEqual(item['address'],source['address'])
            self.assertEqual(item['addressStatus'],source['address_status'])
            self.assertEqual(item['addressSource'],source['address_source_url'])
            self.assertEqual(item['addressCheckedOn'],source['address_checked_on'])
        public=list(csv.DictReader(io.StringIO(generated[b.ROOT/'docs/contacts.csv'].decode('utf-8-sig'))))
        self.assertIn('address',public[0])
        self.assertIn('address_source_url',public[0])
        example=next(x for x in public if x['owner_id']=='b45bc16582')
        self.assertIn('오산시',example['address'])
    def test_user_provided_google_addresses(self):
        orgs, *_ = b.load()
        by_id = {o['org_id']:o for o in orgs}
        legacy_orgs = [o for o in orgs if not o['org_id'].startswith(('ORG-Y22-','ORG-Z26-','ORG-N24-','ORG-R25-','ORG-NC25-','ORG-NC26-','ORG-NC27-','ORG-D26-','ORG-P26-','ORG-API26-'))]
        self.assertEqual(sum(bool(o['address']) for o in legacy_orgs),101)
        self.assertEqual(by_id['ORG-Y22-SPEC']['address_status'],'공식')
        self.assertIn('성호대로 43',by_id['ORG-Y22-SPEC']['address'])
        self.assertEqual(sum(o['address_status']=='사용자 제공·구글' for o in orgs),18)
        self.assertIn('오산로278번길 3',by_id['d0f9a938bd']['address'])
        self.assertIn('효원로308번길 34',by_id['eac1ed57a3']['address'])
        for org_id in ['438b636f15','f6f1f88fda','bd69f8d5ea','22ca867996','aa30852634','f5cda30b9e']:
            self.assertFalse(by_id[org_id]['address'])
        for org in orgs:
            if org['address_status']=='사용자 제공·구글':
                self.assertTrue(org['address_source_url'].startswith('https://www.google.com/maps/search/'))

    def test_invalid_address_evidence_rejected(self):
        self.change('organizations.csv',lambda rs:rs[0].update(address='경기도 오산시 가상동 1',address_status='공식',address_source_url='',address_checked_on='2026-10-23'))
        with self.assertRaises(ValueError):b.generate()
    def test_verified_service_links_are_separate_from_evidence(self):
        services=b.load()[1]
        links=b.load_verified_links(services)['SVC-Z26-018']
        self.assertEqual({item['kind'] for item in links},{'official_guide','consultation'})
        self.assertTrue(all(item['checked_on'] and item['source_url'] for item in links))
        path=b.ROOT/'data/service-links.json'
        path.write_text(json.dumps({'SVC-Z26-018':[dict(links[0],url='javascript:alert(1)')]}),encoding='utf-8')
        with self.assertRaises(ValueError): b.generate()

    def test_regeneration_idempotent(self):
        first=b.generate()
        for p,v in first.items():p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(v)
        self.assertEqual(first,b.generate())

class ServiceReviewQueue(unittest.TestCase):
    """Every service in data/services.csv must sit in the review ledger (2026-11-03 random audit P1)."""
    def ids(self,rel):
        with (b.ROOT/rel).open(encoding='utf-8-sig',newline='') as f: return [r['service_id'] for r in csv.DictReader(f)]
    def test_review_queue_matches_services(self):
        src,queue=self.ids('data/services.csv'),self.ids('docs/service-review-queue.csv')
        self.assertEqual(len(queue),len(set(queue)),'duplicate service_id in review queue')
        self.assertEqual(set(src)-set(queue),set(),'run: python scripts/sync_service_review_queue.py')
        self.assertEqual(set(queue)-set(src),set(),'review queue keeps a service that is no longer in data/services.csv')
    def test_added_rows_are_never_marked_reviewed(self):
        with (b.ROOT/'docs/service-review-queue.csv').open(encoding='utf-8-sig',newline='') as f: rows=list(csv.DictReader(f))
        added=[r for r in rows if r['official_evidence_rechecked'].startswith('미검토')]
        self.assertTrue(all(r['current_intake_verified']=='미확인' for r in added))
        self.assertTrue(all(r['followup_priority'].startswith('미검토') for r in added))

if __name__=='__main__':unittest.main()
