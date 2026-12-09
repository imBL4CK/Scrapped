RecipeViewerEvents.addInformation("item", (e) => {
  const information = [
    {
      item: ["omni_util:withered_tear", "omni_util:hex_sigil"],
      info: "index.scrapped.withered_tear_and_hex_sigil.0",
    },
    {
      item: ["scrapped:quartz_sliver"],
      info: "index.scrapped.quartz_sliver.0",
    },
  ];
  information.forEach((jei) => {
    e.add(jei.item, [Text.translate(jei.info)]);
  });
});
