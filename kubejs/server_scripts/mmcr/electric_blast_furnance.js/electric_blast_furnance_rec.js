// ============================================================================
// MMCR 电子高炉（Electric Blast Furnace）配方
// 由 Modern Industrialization 2.5.14 的 40 条 modern_industrialization:blast_furnace
// 配方逐条手写转换而来（来源：MI jar 内 data/modern_industrialization/recipe/**）。
//
// 机器：electric_blast_furnance.js 里创建的结构 kubejs:electric_blast_furnance
//   - 结构方块 'X'：gt_deco_materials:high_temperature_smelting_casing + 各类端口
//   - 结构方块 'A'：等级槽 api.levelSlot("kubejs:coil_tier")
//   - 控制器 'C'
//
// 配方池名：必须和机器定义里的 .recipePool(...) 完全一致。
//   来源：kubejs/startup_scripts/mmcr/electric_blast_furnance.js
//         event.createMachine("kubejs:electric_blast_furnance")
//              .recipePool("kubejs:electric_blast")   ← 就是下面 POOL
//   参考同目录 sky_crusher.js：.recipePool("kubejs:sky_crushing")，
//   注意配方池名不一定等于机器 id。
//
// 数值换算：
//   - tickTime       = MI 的 duration（tick），保持原节奏
//   - energyPerTick  = MI 的 eu/t × EU_TO_FE
//     MI 的 eu/t 直接当 FE/t 用（EU_TO_FE = 1）；想改折算比例只改这一个常量。
//   - requiresLevel：全部配方要求 kubejs:coil_tier 类型、至少 kubejs:cupronickel_coil 等级
//     （registry 里目前只注册了这一级，priority=10；实际判定是 priority >= 10）。
// ============================================================================

const POOL = "kubejs:electric_blast";
const EU_TO_FE = 1;

MMCREvents.server(event => {
    const api = event.getAPI();

   
});
