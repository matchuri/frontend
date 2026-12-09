import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const sourceRoot = fileURLToPath(new URL("../../src/", import.meta.url));

const noFeatureUiImports = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      uiDependency: "Feature domain and infrastructure files cannot import feature UI.",
    },
  },
  create(context) {
    function checkImport(node) {
      const source = node.source;
      const specifier =
        source?.type === "TemplateLiteral" && source.expressions.length === 0
          ? source.quasis[0].value.cooked
          : source?.value;
      if (typeof specifier !== "string") {
        return;
      }

      let destination;
      if (specifier.startsWith("@/")) {
        destination = resolve(sourceRoot, specifier.slice(2));
      } else if (specifier.startsWith("features/")) {
        destination = resolve(sourceRoot, specifier);
      } else if (specifier.startsWith("./") || specifier.startsWith("../")) {
        destination = resolve(dirname(context.filename), specifier);
      } else {
        return;
      }

      const [directory, , layer] = relative(sourceRoot, destination).split(sep);
      if (directory === "features" && layer === "ui") {
        context.report({ node: source, messageId: "uiDependency" });
      }
    }

    return {
      ImportDeclaration: checkImport,
      ExportNamedDeclaration: checkImport,
      ExportAllDeclaration: checkImport,
      ImportExpression: checkImport,
    };
  },
};

export default noFeatureUiImports;
