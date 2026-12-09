import assert from "node:assert/strict";
import { test } from "node:test";
import { ESLint } from "eslint";

const eslint = new ESLint();
const ruleId = "matchuri/no-feature-ui-imports";

async function check(filePath, code) {
  const [result] = await eslint.lintText(code, { filePath });
  assert.equal(result.fatalErrorCount, 0);
  return result.messages.filter((message) => message.ruleId === ruleId);
}

test("warns on feature UI imports from domain and infrastructure", async () => {
  const examples = [
    ["example/domain/model.ts", "import type { Card } from '@/features/another/ui/Card';"],
    ["example/infrastructure/api/client.ts", "export * from '../../ui';"],
    ["example/domain/model.ts", "import('features/another/ui/Card');"],
    ["example/infrastructure/api/client.ts", "import(`../../ui/Card`);"],
  ];

  for (const [file, code] of examples) {
    const findings = await check(`src/features/${file}`, code);
    assert.equal(findings.length, 1, code);
    assert.equal(findings[0].severity, 1, code);
  }
});

test("allows dependencies that stay within the declared layer boundary", async () => {
  const examples = [
    ["example/domain/model.ts", "import type { Menu } from '@/features/another/domain/menu';"],
    ["example/infrastructure/api/client.ts", "export * from '../../domain/model/ui';"],
    ["example/ui/Card.tsx", "export * from '../ui/OtherCard';"],
    ["example/application/usecase.ts", "import('external-package');"],
  ];

  for (const [file, code] of examples) {
    assert.deepEqual(await check(`src/features/${file}`, code), [], code);
  }
});
