-- 오산 복지자원 찾기 첫 화면 방문 집계(평가 페이지 집계와 별도). 기존 표는 건드리지 않는다.
CREATE TABLE IF NOT EXISTS site_events (id TEXT PRIMARY KEY, site TEXT NOT NULL CHECK(site IN ('resources')), day TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS site_daily (site TEXT NOT NULL, day TEXT NOT NULL, visits INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(site,day));
CREATE TRIGGER IF NOT EXISTS count_site_event AFTER INSERT ON site_events BEGIN
 INSERT INTO site_daily(site,day,visits) VALUES(NEW.site,NEW.day,1)
 ON CONFLICT(site,day) DO UPDATE SET visits=visits+1;
END;
