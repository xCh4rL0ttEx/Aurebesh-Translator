# Small API for your own computer: ruby ruby/api.rb
# then open http://localhost:4567/translate?text=hello
require "socket"
require "uri"
require_relative "aurebesh"

LIMIT = 2000

def reply(path)
  route, query = path.split("?", 2)
  params = URI.decode_www_form(query.to_s).to_h
  return [200, Aurebesh::DATA] if route == "/letters"
  return [404, { error: "Try /translate?text=hello, /english?names=Herf+Isk or /letters" }] unless %w[/translate /english].include?(route)

  key = route == "/translate" ? "text" : "names"
  text = params[key].to_s
  return [400, { error: "Add ?#{key}= to the address" }] if text.strip.empty?
  return [400, { error: "Keep it under #{LIMIT} characters" }] if text.length > LIMIT
  return [200, { names: text, english: Aurebesh.english(text) }] if route == "/english"

  joined = params["joined"] != "false"
  [200, { text: text, joined: joined, names: Aurebesh.names(text, joined: joined), letters: Aurebesh.split(text, joined: joined) }]
rescue ArgumentError
  [400, { error: "That address could not be read" }]
end

def handle(client)
  verb, path = client.gets("\n", 20_000).to_s.split
  while (line = client.gets("\n", 20_000)) && line != "\r\n"; end
  status, data = verb == "GET" && path ? reply(path) : [405, { error: "Only GET works here" }]
  body = JSON.pretty_generate(data)
  client.write "HTTP/1.1 #{status}\r\nContent-Type: application/json; charset=utf-8\r\n" \
               "Content-Length: #{body.bytesize}\r\nConnection: close\r\n\r\n#{body}"
rescue IOError, SystemCallError
  nil
ensure
  client.close
end

if __FILE__ == $PROGRAM_NAME
  port = (ARGV.first || 4567).to_i
  server = TCPServer.new("127.0.0.1", port)
  puts "Running at http://localhost:#{port} (Ctrl+C to stop)"
  begin
    loop { Thread.new(server.accept) { |client| handle(client) } }
  rescue Interrupt
    puts "Stopped"
  end
end
