-- Inline code may break after _ / \ . so long paths and file names fit in
-- table columns of the PDF.
local esc = {
  ['\\'] = '\\textbackslash{}', ['{'] = '\\{', ['}'] = '\\}', ['_'] = '\\_',
  ['^'] = '\\^{}', ['%'] = '\\%', ['#'] = '\\#', ['&'] = '\\&', ['$'] = '\\$',
  ['~'] = '\\textasciitilde{}',
}
local breaks = { ['_'] = true, ['/'] = true, ['\\'] = true, ['.'] = true }

function Code(el)
  if not FORMAT:match('latex') then return nil end
  local out = {}
  for _, cp in utf8.codes(el.text) do
    local ch = utf8.char(cp)
    out[#out + 1] = esc[ch] or ch
    if breaks[ch] then out[#out + 1] = '\\allowbreak{}' end
  end
  return pandoc.RawInline('latex', '\\texttt{' .. table.concat(out) .. '}')
end
