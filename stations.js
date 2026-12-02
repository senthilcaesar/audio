// Live radio stations shown above the recordings, in dial order (FM, then AM), except WBZ, which is pinned first. Edit by hand (build.sh doesn't touch this file).
//   name      shown in the list and player
//   kind      optional: "news" puts it in the News radio card; otherwise it goes under Music radio
//   city      shown under the frequency on Music radio tiles
//   sub       second line in the list
//   ini       text on the generated cover (frequency reads better than initials)
//   src       live stream URL
//   fallback  optional: tried automatically if src refuses to connect
//   nowPlaying optional: where to read the current song (polled every 20 s)
//               { type: "triton", mount }               StreamTheWorld stations
//               { type: "iheart", id }                  iHeart stations
//               { type: "icecast", url, mount, format } stream server status; format says how its
//                                                       title reads: "artist-title", "title-artist", or "show"
//   usOnly    optional: the broadcaster only serves US listeners; shown in the list and in the error
window.STATIONS = [
  {
    name: "WBZ NewsRadio 1030",
    city: "Boston",
    kind: "news",
    sub: "Boston's main all-news radio station",
    ini: "1030",
    src: "https://stream.revma.ihrhls.com/zc7729",
  },
  {
    name: "WMBR 88.1",
    city: "Boston",
    sub: "MIT college radio",
    ini: "88.1",
    src: "https://wmbr.org:8002/hi",
    nowPlaying: { type: "icecast", url: "https://wmbr.org:8002/status-json.xsl", mount: "/hi", format: "show" },
  },
  {
    name: "WERS 88.9 FM",
    city: "Boston",
    sub: "Emerson College radio",
    ini: "88.9",
    src: "https://playerservices.streamtheworld.com/api/livestream-redirect/WERSFM.mp3",
    nowPlaying: { type: "triton", mount: "WERSFM" },
  },
  {
    name: "GBH 89.7",
    city: "Boston",
    kind: "news",
    sub: "NPR news & talk",
    ini: "89.7",
    src: "https://wgbh-live.streamguys1.com/wgbh.mp3",
  },
  {
    name: "WBUR 90.9",
    city: "Boston",
    kind: "news",
    sub: "NPR news · Boston University",
    ini: "90.9",
    src: "https://fm909.wbur.org/wbur_www",
  },
  {
    name: "WUMB 91.9",
    city: "Boston",
    sub: "Folk & Americana · UMass Boston",
    ini: "91.9",
    src: "https://wumb.streamguys1.com/wumb919fast",
    nowPlaying: { type: "icecast", url: "https://wumb.streamguys1.com/status-json.xsl", mount: "/wumb919fast", format: "title-artist" },
  },
  {
    name: "92.5 The River",
    city: "Boston",
    sub: "Adult alternative",
    ini: "92.5",
    src: "https://nebcoradio.com:8443/WXRV",
    nowPlaying: { type: "icecast", url: "https://nebcoradio.com:8443/status-json.xsl", mount: "/WXRV", format: "artist-title" },
  },
  {
    name: "Bloomberg Radio Boston 92.9",
    city: "Boston",
    kind: "news",
    sub: "Business news",
    ini: "92.9",
    // WBOS appears to be limited to US listeners; outside the US the national
    // Bloomberg Radio feed (WBBR New York) plays instead.
    src: "https://playerservices.streamtheworld.com/api/livestream-redirect/WBOSFM.mp3",
    fallback: "https://playerservices.streamtheworld.com/api/livestream-redirect/WBBRAMAAC.aac",
  },
  {
    name: "Classic Rock 100.7 WZLX",
    city: "Boston",
    sub: "Classic rock",
    ini: "100.7",
    src: "https://stream.revma.ihrhls.com/zc7730",
    nowPlaying: { type: "iheart", id: 7730 },
  },
  {
    name: "Kiss 108",
    city: "Boston",
    sub: "Top 40 pop",
    ini: "108",
    src: "https://stream.revma.ihrhls.com/zc1097",
    nowPlaying: { type: "iheart", id: 1097 },
  },
  // New York City, in dial order.
  {
    name: "WKCR 89.9",
    city: "New York City",
    sub: "Jazz & more · Columbia University",
    ini: "89.9",
    src: "https://wkcr.streamguys1.com/live",
    nowPlaying: { type: "icecast", url: "https://wkcr.streamguys1.com/status-json.xsl", mount: "/live", format: "show" },
  },
  {
    name: "WFUV 90.7",
    city: "New York City",
    sub: "Adult alternative · Fordham University",
    ini: "90.7",
    src: "https://onair.wfuv.org/onair-hi",
    nowPlaying: { type: "iheart", id: 6430 },
  },
  {
    name: "Z100",
    city: "New York City",
    sub: "Top 40",
    ini: "100.3",
    src: "https://stream.revma.ihrhls.com/zc1469",
    nowPlaying: { type: "iheart", id: 1469 },
  },
  {
    name: "Q104.3",
    city: "New York City",
    sub: "Classic rock",
    ini: "104.3",
    src: "https://stream.revma.ihrhls.com/zc1465",
    nowPlaying: { type: "iheart", id: 1465 },
  },
  {
    name: "Power 105.1",
    city: "New York City",
    sub: "Hip hop & R&B",
    ini: "105.1",
    src: "https://stream.revma.ihrhls.com/zc1481",
    nowPlaying: { type: "iheart", id: 1481 },
  },
  {
    name: "WQXR 105.9",
    city: "New York City",
    sub: "Classical",
    ini: "105.9",
    src: "https://stream.wqxr.org/wqxr-web",
    nowPlaying: { type: "iheart", id: 5611 },
  },
];
