import { parse_style_info } from './equip_desc_parser';

window.parse_style_info = parse_style_info;

const _template =
  '	<% if (info.isSkill) { %>		<img class="tip-skill-icon" src="<%= info.icon %>" />	<% } %>	<div class="parame <% if (info.isSkill) { %>skill-text<% } %>" style="font-size:14px;margin-left:0px;">		<p class="cYellow fB <% if (info.cifu) { %>cifu-name<% } %>" ><%= info.name %></p>		<p><%= parse_style_info(info.type_desc) %></p>		<p><%= parse_style_info(info.desc) %></p>	</div>';
const tag_re = /<%=?(.*?)%>/g;

export function compile(template) {
  var start = 0;
  var delimeter = '_%_';
  var body = template.replace(tag_re, function (matchedString, group, offset, fullString) {
    var replace = delimeter + ';\n';
    if (matchedString.charAt(2) == '=') {
      replace += '  __out += ' + group + ';\n';
    } else {
      replace += '  ' + group + '\n';
    }
    replace += '  __out += ' + delimeter;
    return replace;
  });
  var functionBody =
    '__out += ' +
    delimeter +
    body +
    delimeter +
    ';\n' +
    'return __out.join(' +
    delimeter +
    '' +
    delimeter +
    ');\n';
  functionBody = functionBody.replace(/'/g, "\\'");
  var regex = new RegExp(delimeter, 'g');
  functionBody = functionBody.replace(regex, "'");
  var re_replace = function foo($1) {
    return '__out.push(' + $1.match(/^__out\s\+\=\s(.*);$/)[1] + ');';
  };
  const function_body =
    'var __out = new Array();' + functionBody.replace(/__out\s\+\=\s(.*);/g, re_replace);
  return new Function('info', function_body);
}

const compile_skill = compile(_template);

export { compile_skill, parse_style_info };
