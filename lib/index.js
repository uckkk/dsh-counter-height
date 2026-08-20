import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "台面高度";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "counter_height",
    description: "台面高度：按参数精确计算，返回详细结果。",
    parameters: {"height_cm":{"type":"number","required":true,"description":"身高（厘米）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const h = Number(a.height_cm);
  const kitchen = Math.round(h / 2 + 5);
  const sink = Math.round(kitchen + 8);
  const wash = Math.round(h * 0.45);
  return { output: { height_cm: h, kitchen_counter_cm: kitchen, kitchen_sink_cm: sink, washbasin_cm: wash, note: "厨房台面≈身高/2+5cm（洗菜区再高8cm）；洗手台≈身高×0.45。175cm→台面92cm、洗手台79cm。" } };
})(args),
  }));
}

export { apply, inject, name };
