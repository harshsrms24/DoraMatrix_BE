import util from "util";

export const deepLogJira = (label: string, data: unknown): void => {
  console.log(`\n📩 ${label} ↓↓↓`);
  console.log(
    util.inspect(data, {
      showHidden: false,
      depth: null,
      colors: true,
    })
  );
};
