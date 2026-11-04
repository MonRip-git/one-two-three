module.exports = {
  "tokenColors": [
    {
      "scope": [
        "comment",
        "punctuation.definition.comment"
      ],
      "settings": {
        "foreground": "$syntax.muted",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "keyword",
        "keyword.control",
        "keyword.operator.word",
        "storage.type",
        "storage.modifier"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "keyword.operator",
        "punctuation.accessor",
        "punctuation.separator"
      ],
      "settings": {
        "foreground": "$syntax.muted"
      }
    },
    {
      "scope": [
        "string",
        "string.quoted",
        "string.template",
        "string.interpolated"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "constant.numeric",
        "constant.language",
        "constant.character",
        "constant.other",
        "constant.character.escape"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "constant.language.boolean",
        "constant.language.null",
        "constant.language.undefined"
      ],
      "settings": {
        "foreground": "$syntax.purple",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "variable.function"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "entity.name.type",
        "entity.name.class",
        "support.type",
        "support.class",
        "entity.name.struct",
        "entity.name.enum"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.namespace",
        "entity.name.module",
        "entity.name.package"
      ],
      "settings": {
        "foreground": "$syntax.cyan"
      }
    },
    {
      "scope": [
        "variable.parameter",
        "meta.parameter",
        "variable.other.readwrite"
      ],
      "settings": {
        "foreground": "$syntax.blue",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "variable",
        "identifier",
        "meta.definition.variable"
      ],
      "settings": {
        "foreground": "$syntax.foreground"
      }
    },
    {
      "scope": [
        "entity.name.tag",
        "punctuation.definition.tag",
        "entity.name.tag.yaml"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "entity.other.attribute-name",
        "entity.name.attribute"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "entity.name.section",
        "markup.heading",
        "markup.heading punctuation"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "entity.name.property",
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "storage",
        "storage.type.annotation",
        "punctuation.definition.annotation"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "support.constant",
        "support.variable",
        "constant.other.symbol"
      ],
      "settings": {
        "foreground": "$syntax.cyan"
      }
    },
    {
      "scope": [
        "entity.name.label",
        "entity.name.operator"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "meta.selector",
        "entity.other.attribute-name.class",
        "entity.other.attribute-name.id"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.function.decorator",
        "meta.decorator"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "invalid",
        "invalid.illegal"
      ],
      "settings": {
        "foreground": "$syntax.red",
        "fontStyle": "underline"
      }
    },
    {
      "scope": [
        "markup.bold"
      ],
      "settings": {
        "foreground": "$syntax.yellow",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "markup.italic"
      ],
      "settings": {
        "foreground": "$syntax.blue",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inline.raw",
        "markup.fenced_code",
        "markup.raw.block"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "markup.quote"
      ],
      "settings": {
        "foreground": "$syntax.muted",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "markup.inserted"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "markup.deleted"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "markup.changed"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "markup.underline"
      ],
      "settings": {
        "foreground": "$syntax.blue",
        "fontStyle": "underline"
      }
    },
    {
      "scope": [
        "markup.strikethrough"
      ],
      "settings": {
        "foreground": "$syntax.muted",
        "fontStyle": "strikethrough"
      }
    },
    {
      "scope": [
        "punctuation.definition.string",
        "punctuation.definition.template-expression"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "punctuation.section.embedded",
        "meta.embedded"
      ],
      "settings": {
        "foreground": "$syntax.cyan"
      }
    },
    {
      "scope": [
        "source.css entity.name.tag",
        "source.scss entity.name.tag"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "entity.other.attribute-name.css",
        "support.type.property-name.css"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "support.constant.property-value.css",
        "constant.other.color.rgb-value"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.selector.css",
        "entity.name.tag.css"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "entity.name.function.sql",
        "support.function.sql"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "keyword.other.DML.sql",
        "keyword.other.DDL.sql"
      ],
      "settings": {
        "foreground": "$syntax.purple",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "entity.name.function.go",
        "support.function.go"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "entity.name.type.go",
        "storage.type.go"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.function.python",
        "support.function.builtin.python"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "entity.name.type.class.python",
        "support.type.python"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "constant.language.python",
        "constant.language.java"
      ],
      "settings": {
        "foreground": "$syntax.purple",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "entity.name.function.java",
        "entity.name.method.java"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "storage.type.java",
        "storage.type.cs"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.function.cpp",
        "entity.name.function.c"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "support.type.primitive.cpp",
        "storage.type.primitive.cpp"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.function.rust",
        "support.function.rust"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "storage.type.rust",
        "entity.name.type.rust"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.function.js",
        "entity.name.function.ts"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "entity.name.type.ts",
        "support.type.primitive.ts"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "variable.other.constant",
        "constant.other.enum"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "meta.object-literal.key string",
        "meta.mapping.key string"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "source.json meta.structure.dictionary.key string"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "source.yaml entity.name.tag"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "text.html.basic entity.name.tag"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "text.html.basic entity.other.attribute-name"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "text.html.basic string.quoted"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "source.shell variable.other"
      ],
      "settings": {
        "foreground": "$syntax.foreground"
      }
    },
    {
      "scope": [
        "source.shell support.function"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "source.shell keyword.operator"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "source.dockerfile entity.name.function"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "source.ini entity.name.section"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "source.ini entity.name.tag"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "source.toml entity.name.section"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "source.toml support.type.property-name"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "source.diff meta.diff.header"
      ],
      "settings": {
        "foreground": "$syntax.blue",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "source.diff markup.inserted"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "source.diff markup.deleted"
      ],
      "settings": {
        "foreground": "$syntax.red"
      }
    },
    {
      "scope": [
        "keyword.control.import",
        "keyword.control.export",
        "keyword.control.from",
        "keyword.control.as",
        "keyword.operator.new",
        "keyword.operator.expression",
        "keyword.operator.type",
        "storage.type.function.python",
        "keyword.package.go",
        "keyword.import.go"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "variable.language.this",
        "variable.language.self",
        "variable.language.super",
        "variable.parameter.function.language.special.self"
      ],
      "settings": {
        "foreground": "$syntax.orange",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "entity.name.tag.tsx",
        "entity.name.tag.jsx",
        "support.class.component",
        "support.class.component.tsx",
        "support.class.component.jsx"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "entity.name.type.interface",
        "entity.name.type.alias",
        "entity.name.type.module",
        "support.type.builtin",
        "support.type.primitive"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "meta.type.parameters entity.name.type",
        "entity.name.type.parameter"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "storage.type.function.arrow",
        "keyword.operator.arrow",
        "keyword.operator.assignment",
        "keyword.operator.comparison",
        "keyword.operator.logical",
        "keyword.operator.arithmetic"
      ],
      "settings": {
        "foreground": "$syntax.muted"
      }
    },
    {
      "scope": [
        "variable.other.object",
        "meta.template.expression"
      ],
      "settings": {
        "foreground": "$syntax.foreground"
      }
    },
    {
      "scope": [
        "support.type.property-name.json",
        "meta.structure.dictionary.json support.type.property-name"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "string.unquoted.plain.out.yaml",
        "string.unquoted.plain.in.yaml"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "punctuation.definition.block.sequence.item.yaml",
        "punctuation.separator.key-value.mapping.yaml",
        "meta.separator.markdown",
        "meta.tag.sgml.doctype"
      ],
      "settings": {
        "foreground": "$syntax.muted"
      }
    },
    {
      "scope": [
        "keyword.control.flow.block-scalar.yaml",
        "punctuation.definition.anchor.yaml",
        "entity.name.type.anchor.yaml"
      ],
      "settings": {
        "foreground": "$syntax.accent"
      }
    },
    {
      "scope": [
        "variable.other.alias.yaml"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "markup.heading.markdown",
        "markup.heading.setext",
        "entity.name.section.markdown"
      ],
      "settings": {
        "foreground": "$syntax.accent",
        "fontStyle": "bold"
      }
    },
    {
      "scope": [
        "punctuation.definition.list.begin.markdown",
        "markup.list.numbered.markdown",
        "markup.list.unnumbered.markdown"
      ],
      "settings": {
        "foreground": "$syntax.accent"
      }
    },
    {
      "scope": [
        "markup.underline.link",
        "markup.underline.link.markdown",
        "string.other.link.title.markdown",
        "string.other.link.description.markdown"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    },
    {
      "scope": [
        "fenced_code.block.language",
        "markup.fenced_code.block.markdown punctuation.definition.markdown"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "keyword.other.unit",
        "keyword.other.unit.css"
      ],
      "settings": {
        "foreground": "$syntax.yellow"
      }
    },
    {
      "scope": [
        "entity.other.pseudo-class",
        "entity.other.pseudo-element",
        "entity.other.attribute-name.pseudo-class.css",
        "entity.other.attribute-name.pseudo-element.css",
        "support.type.vendored.property-name"
      ],
      "settings": {
        "foreground": "$syntax.accent"
      }
    },
    {
      "scope": [
        "variable.css",
        "variable.argument.css",
        "variable.scss",
        "support.function.misc.css"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "punctuation.definition.entity.html",
        "constant.character.entity.html"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "support.variable.magic.python",
        "entity.name.function.macro.rust",
        "support.function.macro.rust",
        "punctuation.definition.variable",
        "variable.other.normal.shell"
      ],
      "settings": {
        "foreground": "$syntax.purple"
      }
    },
    {
      "scope": [
        "entity.name.lifetime.rust",
        "storage.modifier.lifetime.rust",
        "keyword.control.directive",
        "meta.preprocessor",
        "entity.name.function.preprocessor",
        "constant.other.placeholder"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "string.quoted.other.lt-gt.include",
        "string.quoted.double.include"
      ],
      "settings": {
        "foreground": "$syntax.greenAlt"
      }
    },
    {
      "scope": [
        "entity.name.scope-resolution",
        "entity.name.namespace.cpp"
      ],
      "settings": {
        "foreground": "$syntax.cyan"
      }
    },
    {
      "scope": [
        "string.regexp",
        "constant.regexp",
        "keyword.operator.quantifier.regexp",
        "punctuation.definition.group.regexp"
      ],
      "settings": {
        "foreground": "$syntax.orange"
      }
    },
    {
      "scope": [
        "comment.block.documentation",
        "comment.block.javadoc",
        "comment.block.documentation.python"
      ],
      "settings": {
        "foreground": "$syntax.muted",
        "fontStyle": "italic"
      }
    },
    {
      "scope": [
        "storage.type.class.jsdoc",
        "punctuation.definition.block.tag.jsdoc",
        "entity.name.type.instance.jsdoc",
        "keyword.other.documentation"
      ],
      "settings": {
        "foreground": "$syntax.green"
      }
    },
    {
      "scope": [
        "variable.other.jsdoc"
      ],
      "settings": {
        "foreground": "$syntax.blue"
      }
    }
  ],
  "semanticTokenColors": {
    "namespace": {
      "foreground": "$syntax.cyan"
    },
    "class": {
      "foreground": "$syntax.green"
    },
    "enum": {
      "foreground": "$syntax.green"
    },
    "interface": {
      "foreground": "$syntax.green"
    },
    "struct": {
      "foreground": "$syntax.green"
    },
    "type": {
      "foreground": "$syntax.green"
    },
    "typeParameter": {
      "foreground": "$syntax.orange"
    },
    "parameter": {
      "foreground": "$syntax.blue"
    },
    "variable": {
      "foreground": "$syntax.foreground"
    },
    "property": {
      "foreground": "$syntax.purple"
    },
    "enumMember": {
      "foreground": "$syntax.yellow"
    },
    "event": {
      "foreground": "$syntax.cyan"
    },
    "function": {
      "foreground": "$syntax.blue"
    },
    "method": {
      "foreground": "$syntax.blue"
    },
    "macro": {
      "foreground": "$syntax.purple"
    },
    "keyword": {
      "foreground": "$syntax.accent"
    },
    "modifier": {
      "foreground": "$syntax.accent"
    },
    "comment": {
      "foreground": "$syntax.muted"
    },
    "string": {
      "foreground": "$syntax.greenAlt"
    },
    "number": {
      "foreground": "$syntax.yellow"
    },
    "regexp": {
      "foreground": "$syntax.orange"
    },
    "operator": {
      "foreground": "$syntax.muted"
    },
    "decorator": {
      "foreground": "$syntax.purple"
    },
    "label": {
      "foreground": "$syntax.yellow"
    }
  }
};
