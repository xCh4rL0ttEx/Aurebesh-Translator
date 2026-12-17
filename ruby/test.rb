# ruby ruby/test.rb
require_relative "api"

def check(what, got, want)
  abort "FAILED #{what}: got #{got.inspect}, wanted #{want.inspect}" unless got == want
  puts "ok  #{what}"
end

check "26 letters", Aurebesh::LETTERS.size, 26
check "letters", Aurebesh.names("hi you"), "Herf Isk / Yirt Osk Usk"
check "joined", Aurebesh.names("The thing"), "Thesh Esk / Thesh Isk Nen"
check "separate", Aurebesh.names("the", joined: false), "Trill Herf Esk"
check "accents", Aurebesh.names("Café"), "Cresh Aurek Forn Esk"
check "numbers", Aurebesh.names("R2-D2!"), "Resh 2 - Dorn 2 !"
check "spaces", Aurebesh.names("  a \n b "), "Aurek / Besh"
check "back to English", Aurebesh.english(Aurebesh.names("charlotte")), "charlotte"
check "api", reply("/translate?text=hi")[1][:names], "Herf Isk"
check "api english", reply("/english?names=Herf+Isk")[1][:english], "hi"
check "api empty", reply("/translate")[0], 400
check "api not found", reply("/nope")[0], 404
puts "All good"
