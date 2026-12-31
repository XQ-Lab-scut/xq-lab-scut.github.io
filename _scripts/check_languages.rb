# Run after a build, with the generated folder and optional repository path.
root = ARGV.fetch(0, "_site")
base = ARGV[1].to_s.delete_suffix("/")
routes = ["/"] + %w[research facilities publications people collaboration news contact].map { |name| "/#{name}/" }

{ "en" => "", "zh-CN" => "/zh" }.each do |lang, prefix|
  other = prefix.empty? ? "/zh" : ""
  routes.each do |route|
    path = File.join(root, prefix, route, "index.html")
    html = File.read(path, encoding: "UTF-8")
    raise "Wrong language in #{path}" unless html.include?(%(<html lang="#{lang}">))
    switch = html[/<a class="language-switch"[^>]*>/]
    unless switch&.include?(%(href="#{base}#{other}#{route}"))
      raise "Incorrect language switch in #{path}"
    end
    header = html[/<header class="site-header".*?<\/header>/m]
    routes.each do |to|
      raise "Missing #{to} in #{path}" unless header&.include?(%(href="#{base}#{prefix}#{to}"))
    end
    raise "Missing page title in #{path}" unless html.match?(%r{<h1[^>]*>\s*\S+.*?</h1>}m)
  end
  { "alumni" => "people", "projects" => "research" }.each do |from, to|
    path = File.join(root, prefix, from, "index.html")
    html = File.read(path, encoding: "UTF-8")
    raise "Bad redirect in #{path}" unless html.include?("0; url=#{base}#{prefix}/#{to}/")
  end
end
puts "Verified both languages, main menus, language switches and redirects."
