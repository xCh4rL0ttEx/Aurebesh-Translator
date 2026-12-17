# ruby ruby/translate.rb "Hello there"
# ruby ruby/translate.rb --separate "Hello there"
# ruby ruby/translate.rb --english "Herf Esk Leth Leth Osk"
require_relative "aurebesh"

mode = ARGV.first&.start_with?("--") ? ARGV.shift : nil
text = ARGV.join(" ")
abort "Usage: ruby ruby/translate.rb [--separate | --english] \"your text\"" if text.empty?

case mode
when nil then puts Aurebesh.names(text)
when "--separate" then puts Aurebesh.names(text, joined: false)
when "--english" then puts Aurebesh.english(text)
else abort "Unknown option #{mode}"
end
