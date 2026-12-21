/* © 2026 오산세교종합사회복지관 김지훈 팀장.
 * 첫 화면은 맨 위에서 연다(2026-12-21).
 * 크롬·엣지는 새로 고침하거나 같은 탭을 다시 열 때, 전에 내려 보던 자리로 화면을 되돌린다.
 * 그래서 사이트에 다시 들어오면 첫 화면이 아래쪽(기관 목록·꼬리말)에서 열렸다.
 * 주소에 #org=… 이나 #searchArea 같은 자리 표시가 있으면 그 자리로 가게 그대로 두고,
 * 자리 표시가 없을 때만 브라우저가 예전 자리로 되돌리지 않게 한다.
 * <head>에서 defer 없이 읽어야 브라우저가 자리를 되돌리기 전에 적용된다. */
(function(){'use strict';
 var h=location.hash;
 if(h&&h!=='#'&&h.toLowerCase()!=='#top')return;
 try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
})();
