

MMCREvents.startup(event => {
    // 等级类型
    const api = event.getAPI()

    // 四个等级（priority 越大等级越高）

    event.createMachine("kubejs:electric_blast_furnance")
        .displayNameKey("machine.kubejs.electric_blast_furnance")
        .recipePool("kubejs:electric_blast")
        .appearance('gt_deco_materials:high_temperature_smelting_casing')
        .allowMultithreading()
        .allowParallelism()
        .maxParallelAmount(2147483647)
        .register()

    
})
