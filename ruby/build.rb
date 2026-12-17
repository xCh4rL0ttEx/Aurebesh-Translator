# Makes js/letters.js from data/letters.json: ruby ruby/build.rb
require_relative "aurebesh"

File.write(File.join(__dir__, "..", "js", "letters.js"),
           "/* made by ruby/build.rb, edit data/letters.json instead */\nwindow.AUREBESH_LETTERS = #{JSON.pretty_generate(Aurebesh::DATA)};\n")
puts "js/letters.js updated"
