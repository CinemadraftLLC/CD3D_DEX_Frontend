export const CONTRACT = '0x9108c36DC1DCbf08187D4f4D4579D72e6A35d979';
export const LINKS = {
  game: 'https://cinemadraft.co/',
  team: 'https://www.cinemadraft.co/team/',
  // CD3D trades in the ApeSwap CD3D/BNB pool; KyberSwap routes to it and knows about the 10% cut.
  swap: `https://kyberswap.com/swap/bnb/bnb-to-${CONTRACT}`,
  explorer: `https://bscscan.com/address/${CONTRACT}`,
};
export const COMMUNITY = [
  ['Telegram', 'https://t.me/CD3DToken'],
  ['Discord', 'https://discord.gg/vRTe2s2sMj'],
  ['X', 'https://x.com/CD3DApp'],
  ['YouTube', 'https://www.youtube.com/channel/UCVWe8ieGq3K_OWP_H7C-69w'],
  ['Medium', 'https://cinemadraft.medium.com/'],
  ['Store', 'https://cinemadraft.myspreadshop.com/cd3d+transparency+white?idea=5f812172f937643293df2058'],
];
const drive = (id) => `https://drive.google.com/file/d/${id}/view`;
export const WHITEPAPERS = [
  ['English', drive('1Ro6mK4MzdSEdwGW05QQW3QPbRFoQwtrN')],
  ['中文', drive('1zQuIsSkAlhTKMYj60_V6h--4d2ZudwLN')],
  ['Español', drive('1z3mq1zySZ_Rf7C85w7ASckZP9PAngetp')],
  ['Bahasa Indonesia', drive('1zHteUdGWAKlQtnrdB3xIaqjeMLJp3HtL')],
  ['Nederlands', drive('10L4Ol0eDHq3W4Vr-z86-JSwCyyyRfQjR')],
  ['한국어', drive('1z4coQJFmRK1M8FM8g2BxsiOamCJ5Y6OD')],
  ['हिन्दी', drive('1zY0c6GRFffvprpVgf8MAqotC8M_fQGiW')],
];
