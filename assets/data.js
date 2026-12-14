/* 马德里体系指定缔约方费率数据
 * 计费规则来源：
 *   1) WIPO《马德里议定书费用表》(Schedule of Fees, as in force on 2023-02-01)
 *   2) WIPO《Individual Fees under the Madrid Protocol》(last update 2026-12-05)
 *   3) 国家知识产权局商标局《马德里商标国际注册申请收费标准》(2019-08-29)
 *   4) 国家知识产权局商标局《指定收取单独规费国家的收费标准》(2026-10-17 起)
 * 中国原属局适用的单独规费范围，以商标局第 4 项名单为准；名单之外按补充费 100 瑞郎计。
 */

const flat = (a) => ({ t: 'flat', a });
const pc = (a) => ({ t: 'pc', a });
const f = (a, b) => ({ t: 'f', a, b });
const f2 = (a, b) => ({ t: 'f2', a, b });
const u3 = (a, b) => ({ t: 'u3', a, b });
const fsa = (a, b, c) => ({ t: 'fsa', a, b, c });

/* c 代码 / zh 中文名 / en 英文名 / r 区域 / d 指定申请规则 / v 续展规则
 * g 宽展期续展规则（可选）/ gs 宽展期每方附加额（可选）/ dual 两约关系 / note 备注
 * d 为 null 表示按补充注册费 100 瑞郎/方计费
 */
const CP_DATA = [
  /* ───────── 区域组织 ───────── */
  { c: 'EU', zh: '欧盟', en: 'European Union', r: '区域组织', d: fsa(789, 48, 144), v: fsa(789, 48, 144), note: '按 1 个缔约方计费，覆盖欧盟 27 个成员国。' },
  { c: 'OA', zh: '非洲知识产权组织', en: 'OAPI', r: '区域组织', d: f(503, 105), v: f(699, 140), g: f(699, 140), gs: 182, alias: 'OAPI 非洲', note: '按 1 个缔约方计费，覆盖 17 个成员国；宽展期续展另加 182 瑞郎。' },
  { c: 'BX', zh: '比荷卢', en: 'Benelux', r: '区域组织', d: null, v: null, dual: true, alias: '荷兰 比利时 卢森堡', note: '按 1 个缔约方计费，覆盖比利时、荷兰、卢森堡；中国原属局按补充费 100 瑞郎计。' },

  /* ───────── 欧洲 ───────── */
  { c: 'GB', zh: '英国', en: 'United Kingdom', r: '欧洲', d: f(240, 64), v: f(261, 64) },
  { c: 'DK', zh: '丹麦', en: 'Denmark', r: '欧洲', d: fsa(301, 30, 90), v: fsa(301, 30, 90) },
  { c: 'NO', zh: '挪威', en: 'Norway', r: '欧洲', d: f(309, 81), v: f(276, 106) },
  { c: 'FI', zh: '芬兰', en: 'Finland', r: '欧洲', d: f(233, 93), v: f(233, 93) },
  { c: 'SE', zh: '瑞典', en: 'Sweden', r: '欧洲', d: f(194, 76), v: f(194, 76) },
  { c: 'IS', zh: '冰岛', en: 'Iceland', r: '欧洲', d: f(257, 56), v: f(257, 56) },
  { c: 'EE', zh: '爱沙尼亚', en: 'Estonia', r: '欧洲', d: f(133, 41), v: flat(165) },
  { c: 'GR', zh: '希腊', en: 'Greece', r: '欧洲', d: f(112, 19), v: f(103, 19) },
  { c: 'IE', zh: '爱尔兰', en: 'Ireland', r: '欧洲', d: f(228, 65), v: f(233, 116) },
  { c: 'TR', zh: '土耳其', en: 'Türkiye', r: '欧洲', d: fsa(143, 41, 46), v: f2(127, 11), g: f2(222, 18), note: '续展单独规费按前 2 类 127 瑞郎、第 3 类起每类 11 瑞郎计。' },
  { c: 'GG', zh: '根西岛', en: 'Guernsey', r: '欧洲', d: f(213, 21), v: f(213, 21) },
  { c: 'JE', zh: '泽西岛', en: 'Jersey', r: '欧洲', d: f(240, 64), v: f(261, 64) },
  { c: 'AL', zh: '阿尔巴尼亚', en: 'Albania', r: '欧洲', d: null, v: null, dual: true },
  { c: 'AT', zh: '奥地利', en: 'Austria', r: '欧洲', d: null, v: null, dual: true },
  { c: 'BA', zh: '波黑', en: 'Bosnia and Herzegovina', r: '欧洲', d: null, v: null, dual: true, alias: '波斯尼亚和黑塞哥维那' },
  { c: 'BG', zh: '保加利亚', en: 'Bulgaria', r: '欧洲', d: null, v: null, dual: true },
  { c: 'BY', zh: '白俄罗斯', en: 'Belarus', r: '欧洲', d: null, v: null, dual: true },
  { c: 'CH', zh: '瑞士', en: 'Switzerland', r: '欧洲', d: null, v: null, dual: true, note: 'WIPO 单独规费表列有瑞士费率，但中国与瑞士同为两约缔约方，单独规费声明不适用，按补充费 100 瑞郎计。' },
  { c: 'CY', zh: '塞浦路斯', en: 'Cyprus', r: '欧洲', d: null, v: null, dual: true },
  { c: 'CZ', zh: '捷克', en: 'Czechia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'DE', zh: '德国', en: 'Germany', r: '欧洲', d: null, v: null, dual: true },
  { c: 'ES', zh: '西班牙', en: 'Spain', r: '欧洲', d: null, v: null, dual: true },
  { c: 'FR', zh: '法国', en: 'France', r: '欧洲', d: null, v: null, dual: true },
  { c: 'HR', zh: '克罗地亚', en: 'Croatia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'HU', zh: '匈牙利', en: 'Hungary', r: '欧洲', d: null, v: null, dual: true },
  { c: 'IT', zh: '意大利', en: 'Italy', r: '欧洲', d: null, v: null, dual: true, note: 'WIPO 单独规费表列有意大利费率，但中国与意大利同为两约缔约方，按补充费 100 瑞郎计。' },
  { c: 'LI', zh: '列支敦士登', en: 'Liechtenstein', r: '欧洲', d: null, v: null, dual: true },
  { c: 'LT', zh: '立陶宛', en: 'Lithuania', r: '欧洲', d: null, v: null },
  { c: 'LV', zh: '拉脱维亚', en: 'Latvia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'MC', zh: '摩纳哥', en: 'Monaco', r: '欧洲', d: null, v: null, dual: true },
  { c: 'MD', zh: '摩尔多瓦', en: 'Republic of Moldova', r: '欧洲', d: null, v: null, dual: true },
  { c: 'ME', zh: '黑山', en: 'Montenegro', r: '欧洲', d: null, v: null, dual: true },
  { c: 'MK', zh: '北马其顿', en: 'North Macedonia', r: '欧洲', d: null, v: null, dual: true, alias: '马其顿' },
  { c: 'PL', zh: '波兰', en: 'Poland', r: '欧洲', d: null, v: null, dual: true },
  { c: 'PT', zh: '葡萄牙', en: 'Portugal', r: '欧洲', d: null, v: null, dual: true },
  { c: 'RO', zh: '罗马尼亚', en: 'Romania', r: '欧洲', d: null, v: null, dual: true },
  { c: 'RS', zh: '塞尔维亚', en: 'Serbia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'RU', zh: '俄罗斯', en: 'Russia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'SI', zh: '斯洛文尼亚', en: 'Slovenia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'SK', zh: '斯洛伐克', en: 'Slovakia', r: '欧洲', d: null, v: null, dual: true },
  { c: 'SM', zh: '圣马力诺', en: 'San Marino', r: '欧洲', d: null, v: null, dual: true },
  { c: 'UA', zh: '乌克兰', en: 'Ukraine', r: '欧洲', d: null, v: null, dual: true },

  /* ───────── 亚洲 ───────── */
  { c: 'JP', zh: '日本', en: 'Japan', r: '亚洲', d: f(221, 208), v: pc(218) },
  { c: 'GE', zh: '格鲁吉亚', en: 'Georgia', r: '亚洲', d: f(314, 115), v: f(314, 115) },
  { c: 'SG', zh: '新加坡', en: 'Singapore', r: '亚洲', d: pc(265), v: pc(310) },
  { c: 'KR', zh: '韩国', en: 'Republic of Korea', r: '亚洲', d: pc(150), v: pc(172) },
  { c: 'TM', zh: '土库曼斯坦', en: 'Turkmenistan', r: '亚洲', d: f(199, 80), v: f(399, 199) },
  { c: 'BH', zh: '巴林', en: 'Bahrain', r: '亚洲', d: pc(1321), v: pc(1321) },
  { c: 'UZ', zh: '乌兹别克斯坦', en: 'Uzbekistan', r: '亚洲', d: f(245, 100), v: f(123, 82) },
  { c: 'OM', zh: '阿曼', en: 'Oman', r: '亚洲', d: pc(417), v: pc(625) },
  { c: 'IL', zh: '以色列', en: 'Israel', r: '亚洲', d: f(503, 378), v: f(896, 757) },
  { c: 'PH', zh: '菲律宾', en: 'Philippines', r: '亚洲', d: pc(74), v: pc(114) },
  { c: 'IN', zh: '印度', en: 'India', r: '亚洲', d: pc(83), v: pc(83) },
  { c: 'SY', zh: '叙利亚', en: 'Syrian Arab Republic', r: '亚洲', d: pc(199), v: pc(199), note: '2026-12-05 起每类由 215 瑞郎调整为 199 瑞郎。' },
  { c: 'LA', zh: '老挝', en: "Lao PDR", r: '亚洲', d: f(41, 29), v: f(41, 29) },
  { c: 'BN', zh: '文莱', en: 'Brunei Darussalam', r: '亚洲', d: f(172, 94), v: pc(125) },
  { c: 'KH', zh: '柬埔寨', en: 'Cambodia', r: '亚洲', d: pc(120), v: pc(120) },
  { c: 'TH', zh: '泰国', en: 'Thailand', r: '亚洲', d: pc(360), v: pc(450) },
  { c: 'ID', zh: '印度尼西亚', en: 'Indonesia', r: '亚洲', d: pc(125), v: pc(157), g: pc(313), note: '2026-10-24 起指定每类由 91 调至 125 瑞郎、续展由 114 调至 157 瑞郎；商标局 2026-10-17 版表格仍列旧值。' },
  { c: 'MY', zh: '马来西亚', en: 'Malaysia', r: '亚洲', d: pc(221), v: pc(201) },
  { c: 'PK', zh: '巴基斯坦', en: 'Pakistan', r: '亚洲', d: pc(47), v: pc(41) },
  { c: 'AE', zh: '阿联酋', en: 'United Arab Emirates', r: '亚洲', d: pc(1420), v: pc(1420) },
  { c: 'QA', zh: '卡塔尔', en: 'Qatar', r: '亚洲', d: pc(984), v: pc(765) },
  { c: 'SA', zh: '沙特阿拉伯', en: 'Saudi Arabia', r: '亚洲', d: pc(1397), v: pc(1397), g: pc(1612), note: '2026-10-08 起加入马德里议定书；宽展期续展每类 1,612 瑞郎。' },
  { c: 'AF', zh: '阿富汗', en: 'Afghanistan', r: '亚洲', d: null, v: null },
  { c: 'AM', zh: '亚美尼亚', en: 'Armenia', r: '亚洲', d: null, v: null, dual: true },
  { c: 'AZ', zh: '阿塞拜疆', en: 'Azerbaijan', r: '亚洲', d: null, v: null, dual: true },
  { c: 'BT', zh: '不丹', en: 'Bhutan', r: '亚洲', d: null, v: null, dual: true },
  { c: 'IR', zh: '伊朗', en: 'Iran', r: '亚洲', d: null, v: null, dual: true },
  { c: 'KG', zh: '吉尔吉斯斯坦', en: 'Kyrgyzstan', r: '亚洲', d: null, v: null, dual: true },
  { c: 'KZ', zh: '哈萨克斯坦', en: 'Kazakhstan', r: '亚洲', d: null, v: null, dual: true },
  { c: 'KP', zh: '朝鲜', en: "Democratic People's Republic of Korea", r: '亚洲', d: null, v: null, dual: true },
  { c: 'MN', zh: '蒙古', en: 'Mongolia', r: '亚洲', d: null, v: null, dual: true },
  { c: 'TJ', zh: '塔吉克斯坦', en: 'Tajikistan', r: '亚洲', d: null, v: null, dual: true },
  { c: 'VN', zh: '越南', en: 'Viet Nam', r: '亚洲', d: null, v: null, dual: true, note: 'WIPO 单独规费表列有越南费率，但中国与越南同为两约缔约方，按补充费 100 瑞郎计。' },

  /* ───────── 美洲 ───────── */
  { c: 'US', zh: '美国', en: 'United States of America', r: '美洲', d: pc(460), v: pc(249) },
  { c: 'MX', zh: '墨西哥', en: 'Mexico', r: '美洲', d: pc(132), v: pc(127) },
  { c: 'CO', zh: '哥伦比亚', en: 'Colombia', r: '美洲', d: f(276, 138), v: f(151, 74), g: f(206, 101), note: '2027-01-01 起申请调为首类 382、每增类 191 瑞郎，续展调为 208 / 102 瑞郎。' },
  { c: 'CW', zh: '库拉索', en: 'Curaçao', r: '美洲', d: u3(250, 26), v: u3(250, 26) },
  { c: 'BQ', zh: '波内赫等三岛', en: 'Bonaire, Sint Eustatius and Saba', r: '美洲', d: u3(163, 17), v: u3(267, 47), alias: '博奈尔 圣尤斯特歇斯 萨巴' },
  { c: 'SX', zh: '圣马丁（荷属）', en: 'Sint Maarten', r: '美洲', d: u3(260, 27), v: u3(260, 27) },
  { c: 'CL', zh: '智利', en: 'Chile', r: '美洲', d: pc(210), v: pc(314) },
  { c: 'BZ', zh: '伯利兹', en: 'Belize', r: '美洲', d: f(189, 40), v: f(149, 30) },
  { c: 'JM', zh: '牙买加', en: 'Jamaica', r: '美洲', d: f(157, 21), v: f(98, 21) },
  { c: 'GD', zh: '格林纳达', en: 'Grenada', r: '美洲', d: f(325, 153), v: f(325, 153) },
  { c: 'TT', zh: '特立尼达和多巴哥', en: 'Trinidad and Tobago', r: '美洲', d: f(166, 18), v: flat(166) },
  { c: 'AG', zh: '安提瓜和巴布达', en: 'Antigua and Barbuda', r: '美洲', d: flat(192), v: flat(89) },
  { c: 'BR', zh: '巴西', en: 'Brazil', r: '美洲', d: pc(251), v: pc(146), g: pc(292) },
  { c: 'CA', zh: '加拿大', en: 'Canada', r: '美洲', d: f(282, 86), v: f(342, 107), note: '2027-01-01 起申请调为首类 291、每增类 88 瑞郎，续展调为 353 / 110 瑞郎。' },
  { c: 'CU', zh: '古巴', en: 'Cuba', r: '美洲', d: null, v: null, dual: true },

  /* ───────── 非洲 ───────── */
  { c: 'GH', zh: '加纳', en: 'Ghana', r: '非洲', d: pc(318), v: pc(310) },
  { c: 'TN', zh: '突尼斯', en: 'Tunisia', r: '非洲', d: f(161, 32), v: f(210, 48) },
  { c: 'ZW', zh: '津巴布韦', en: 'Zimbabwe', r: '非洲', d: f(80, 48), v: flat(64) },
  { c: 'GM', zh: '冈比亚', en: 'Gambia', r: '非洲', d: pc(80), v: flat(199) },
  { c: 'ZM', zh: '赞比亚', en: 'Zambia', r: '非洲', d: f(58, 47), v: f(194, 155) },
  { c: 'MU', zh: '毛里求斯', en: 'Mauritius', r: '非洲', d: f(105, 35), v: f(88, 35) },
  { c: 'CV', zh: '佛得角', en: 'Cabo Verde', r: '非洲', d: f(159, 59), v: pc(81) },
  { c: 'DZ', zh: '阿尔及利亚', en: 'Algeria', r: '非洲', d: null, v: null, dual: true },
  { c: 'BW', zh: '博茨瓦纳', en: 'Botswana', r: '非洲', d: null, v: null },
  { c: 'EG', zh: '埃及', en: 'Egypt', r: '非洲', d: null, v: null, dual: true },
  { c: 'KE', zh: '肯尼亚', en: 'Kenya', r: '非洲', d: null, v: null, dual: true },
  { c: 'LS', zh: '莱索托', en: 'Lesotho', r: '非洲', d: null, v: null, dual: true },
  { c: 'LR', zh: '利比里亚', en: 'Liberia', r: '非洲', d: null, v: null, dual: true },
  { c: 'MG', zh: '马达加斯加', en: 'Madagascar', r: '非洲', d: null, v: null },
  { c: 'MW', zh: '马拉维', en: 'Malawi', r: '非洲', d: null, v: null },
  { c: 'MA', zh: '摩洛哥', en: 'Morocco', r: '非洲', d: null, v: null, dual: true },
  { c: 'MZ', zh: '莫桑比克', en: 'Mozambique', r: '非洲', d: null, v: null, dual: true },
  { c: 'NA', zh: '纳米比亚', en: 'Namibia', r: '非洲', d: null, v: null, dual: true },
  { c: 'RW', zh: '卢旺达', en: 'Rwanda', r: '非洲', d: null, v: null },
  { c: 'ST', zh: '圣多美和普林西比', en: 'Sao Tome and Principe', r: '非洲', d: null, v: null },
  { c: 'SL', zh: '塞拉利昂', en: 'Sierra Leone', r: '非洲', d: null, v: null, dual: true },
  { c: 'SD', zh: '苏丹', en: 'Sudan', r: '非洲', d: null, v: null, dual: true },
  { c: 'SZ', zh: '斯威士兰', en: 'Eswatini', r: '非洲', d: null, v: null, dual: true, alias: '埃斯瓦蒂尼' },

  /* ───────── 大洋洲 ───────── */
  { c: 'AU', zh: '澳大利亚', en: 'Australia', r: '大洋洲', d: pc(217), v: pc(217) },
  { c: 'NZ', zh: '新西兰', en: 'New Zealand', r: '大洋洲', d: pc(46), v: pc(92) },
  { c: 'WS', zh: '萨摩亚', en: 'Samoa', r: '大洋洲', d: pc(146), v: pc(146) }
];

/* 原属局中国，不可指定自身 */
const ORIGIN_CN = { c: 'CN', zh: '中国', note: '原属局，不可作为指定缔约方' };
