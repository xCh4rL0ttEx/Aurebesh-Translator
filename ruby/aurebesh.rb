# Same translator as the website, in Ruby
require "json"

module Aurebesh
  DATA = JSON.parse(File.read(File.join(__dir__, "..", "data", "letters.json"), encoding: "UTF-8"))
  LETTERS = DATA["letters"]
  JOINED = DATA["joined"]
  BY_NAME = LETTERS.merge(JOINED).to_h { |text, name| [name.downcase, text] }

  SPECIAL = {
    "ß" => "ss", "æ" => "ae", "œ" => "oe", "ø" => "o", "ł" => "l", "đ" => "d", "ð" => "d", "þ" => "th",
    "‘" => "'", "’" => "'", "“" => "\"", "”" => "\"", "–" => "-", "\u2014" => "-", "…" => "..."
  }.freeze

  module_function

  # lowercase, no accents, plain quotes and dashes
  def clean(text)
    text.downcase.gsub(/./) { |c| SPECIAL.fetch(c, c) }.unicode_normalize(:nfd).gsub(/[\u0300-\u036f]/, "")
  end

  def split(text, joined: true)
    pairs = joined ? "#{JOINED.keys.join('|')}|" : ""
    clean(text).scan(/#{pairs}./m).map { |t| { text: t, name: JOINED[t] || LETTERS[t] || "" } }
  end

  # "hi you" becomes "Herf Isk / Yirt Osk Usk"
  def names(text, joined: true)
    split(text, joined: joined)
      .map { |t| t[:name].empty? ? (t[:text].match?(/\s/) ? "/" : t[:text]) : t[:name] }
      .join(" ").gsub(%r{/( /)+}, "/").gsub(%r{\A/ ?| ?/\z}, "")
  end

  # letter names back to English
  def english(names)
    names.split.map { |n| n == "/" ? " " : BY_NAME.fetch(n.downcase, n) }.join
  end
end
