import Ajv2020 from "ajv/dist/2020.js";
import schema from "../schemas/workflow.schema.json" with { type: "json" };

const ajv = new Ajv2020({ allErrors: true });
const validate = ajv.compile(schema);

export function validateProgram(input) {
  const valid = validate(input);
  if (valid) return;

  const messages = validate.errors.map((error) => {
    const path = error.instancePath || "/";
    return `${path} ${error.message}`;
  });

  throw new Error(`Invalid workflow input:\n- ${messages.join("\n- ")}`);
}
