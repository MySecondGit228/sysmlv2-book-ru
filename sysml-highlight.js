// SysML v2 syntax highlighting for highlight.js
// Used by mdbook via additional-js in book.toml
//
// Keyword list and semantic categories derived from:
//   sysml-ts/tree-sitter/generated/keywords.js   (174 keywords from xtext spec)
//   sysml-ts/tree-sitter/generated/operators.js   (operator precedence table)
//   sysml-ts/tree-sitter/queries/highlights.scm   (tree-sitter highlight groups)
hljs.registerLanguage('sysml', function(hljs) {

  // ── Full keyword list from the xtext-generated grammar ──────────────
  // Organized by the highlight.scm categories:
  //   @keyword  = language keywords
  //   @type     = identifiers after 'def' or in type position (handled by rules below)
  //   @variable = usage names (handled by rules below)
  var KEYWORDS = {
    keyword:
      // Element / definition keywords (highlights.scm @keyword via definition/usage rules)
      'about abstract accept action actor after alias all allocate allocation ' +
      'analysis and as assert assign assoc assume at attribute ' +
      'behavior bind binding bool by ' +
      'calc case chains class classifier comment composite concern ' +
      'conjugate conjugates conjugation connect connection connector const constant constraint crosses ' +
      'datatype decide def default defined dependency derived differences disjoining disjoint do doc ' +
      'else end entry enum event exhibit exit expose expr ' +
      'false feature featured featuring filter first flow for fork frame from function ' +
      'hastype if implies import in include individual inout interaction interface intersects ' +
      'inv inverse inverting istype item ' +
      'join language library locale loop ' +
      'member merge message meta metaclass metadata multiplicity ' +
      'namespace new nonunique not null ' +
      'objective occurrence of or ordered out ' +
      'package parallel part perform port portion predicate private protected public ' +
      'redefines redefinition ref references render rendering rep require requirement return ' +
      'satisfy send snapshot specialization specializes stakeholder standard state step struct ' +
      'subclassifier subject subset subsets subtype succession ' +
      'terminate then timeslice to transition true type typed typing ' +
      'unions until use var variant variation verification verify via view viewpoint ' +
      'when while xor',
    literal:
      'true false null'
  };

  // ── Comments ────────────────────────────────────────────────────────
  // highlights.scm: (comment) @comment
  var LINE_COMMENT = hljs.COMMENT('//', '$');
  var BLOCK_COMMENT = hljs.COMMENT('/\\*', '\\*/');

  // doc /* ... */ — SysML v2 model-level documentation (distinct from // comments)
  var DOC_COMMENT = {
    className: 'comment',
    begin: /\bdoc\s+\/\*/,
    end: /\*\//,
    relevance: 10
  };

  // ── Short IDs: <REQ-TEMP-001> or <'REQ-TEMP-001'> ──────────────────
  // These are the requirement / element short identifiers
  var SHORT_ID = {
    className: 'symbol',
    begin: /<'?[\w\-]+'?>/,
    relevance: 10
  };

  // ── Metadata annotations: @ReviewStatus ─────────────────────────────
  // highlights.scm: ClassificationTestOperator uses @ but metadata
  // annotations are the primary book usage
  var ANNOTATION = {
    className: 'meta',
    begin: /@\w+/,
    relevance: 5
  };

  // ── Definition names ────────────────────────────────────────────────
  // highlights.scm: (definition name: (identifier) @type)
  // Matches: part def Grinder, action def BrewCycle, etc.
  var DEFINITION_NAME = {
    begin: /\bdef\s+/,
    keywords: 'def',
    contains: [{
      className: 'title.class',
      begin: /[A-Za-z_]\w*/,
      relevance: 0
    }]
  };

  // ── Type references ─────────────────────────────────────────────────
  // highlights.scm: (type_ref (identifier) @type)
  // After a colon in typing position: part grinder : Grinder
  var TYPE_REF = {
    className: 'type',
    begin: /:\s*[A-Z]\w*/,
    contains: [{
      className: 'type',
      begin: /[A-Z]\w*/
    }],
    relevance: 0
  };

  // ── Relationship operators ──────────────────────────────────────────
  // :> (specializes) :>> (redefines) ~ (conjugation) :: (qualification)
  var RELATIONSHIP_OP = {
    className: 'operator',
    begin: /:>>|:>|::>/,
    relevance: 5
  };

  // ── Qualified names ─────────────────────────────────────────────────
  // highlights.scm: (qualified_name (identifier) @type)
  // highlights.scm: (import_decl (identifier) @string.special)
  // Matches: ScalarValues::*, CoffeeMachineDomain::Grinder
  var QUALIFIED_NAME = {
    className: 'title.class',
    begin: /\b[A-Z]\w*(?:::[A-Za-z*]\w*)*/,
    relevance: 0
  };

  // ── Strings ─────────────────────────────────────────────────────────
  var STRING = hljs.QUOTE_STRING_MODE;

  // ── Numbers ─────────────────────────────────────────────────────────
  // Integer and floating point literals
  var NUMBER = {
    className: 'number',
    variants: [
      { begin: /\b\d+\.\d+\b/ },
      { begin: /\b\d+\b/ }
    ],
    relevance: 0
  };

  // ── Comparison / arithmetic operators from operators.js ─────────────
  var OPERATORS = {
    className: 'operator',
    begin: /\?\?|\*\*|[!=]==?|[<>]=?|[+\-*/%^&|~]|\.\.(?!\d)/,
    relevance: 0
  };

  // ── Punctuation (highlights.scm: @punctuation.bracket) ─────────────
  var PUNCTUATION = {
    className: 'punctuation',
    begin: /[{}()\[\];,]/,
    relevance: 0
  };

  return {
    name: 'SysML v2',
    aliases: ['sysml', 'sysmlv2'],
    case_insensitive: false,
    keywords: KEYWORDS,
    contains: [
      DOC_COMMENT,
      LINE_COMMENT,
      BLOCK_COMMENT,
      SHORT_ID,
      ANNOTATION,
      DEFINITION_NAME,
      RELATIONSHIP_OP,
      TYPE_REF,
      QUALIFIED_NAME,
      STRING,
      NUMBER,
      OPERATORS,
      PUNCTUATION
    ]
  };
});

// Re-highlight sysml blocks — mdbook's book.js runs hljs.highlightBlock()
// before additional-js loads, so the sysml language isn't registered yet
// during the first pass. We strip the previous (failed) result and re-run.
document.querySelectorAll('code.language-sysml').forEach(function(block) {
  // Reset: remove hljs class and restore original text (strip any <span> tags
  // that hljs may have inserted during the first pass with no grammar match).
  block.classList.remove('hljs');
  block.textContent = block.textContent;
  hljs.highlightBlock(block);
});
