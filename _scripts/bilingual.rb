# Both languages share one data source. Only content fields with an _en
# variant need separate values. A missing translation falls back to its peer.
module Bilingual
  LOCALES = { "en" => "", "zh" => "/zh" }.freeze
  module_function

  def missing?(value)
    value.nil? || (value.is_a?(String) && value.strip.empty?) || value == []
  end

  def localize(value, locale, path = [])
    case value
    when Array
      value.each_with_index.map { |item, index| localize(item, locale, path + [index + 1]) }
    when Hash
      value.keys.map { |key| key.delete_suffix("_en") }.uniq.to_h do |field|
        english = "#{field}_en"
        primary, fallback = locale == "en" ? [english, field] : [field, english]
        item = value[primary]
        item = value[fallback] if missing?(item) && value.key?(fallback)
        if locale == "en" && missing?(value[english]) && field != "degree" &&
           path.first != "faculty" && Array(item).any? { |part| part.is_a?(String) && part.match?(/\p{Han}/) && !part.start_with?("/") }
          Jekyll.logger.warn "Missing English:", (path + [english]).join(".")
        end
        [field, localize(item, locale, path + [field])]
      end
    else
      value
    end
  end

  def build(site)
    source = site.data.reject { |key, _| key == "translations" || LOCALES.key?(key) }
    pages = site.pages.select { |page| page.data.key?("permalink") && page.ext.match?(/\A\.(html|md)\z/) }
    LOCALES.each do |locale, prefix|
      words = site.data.fetch("translations").fetch(locale)
      data = localize(source, locale)
      data.fetch("site").fetch("main_navigation").each do |entry|
        [entry, *entry["sections"]].each { |item| item["label"] = words.fetch(item["label"]) }
      end
      %w[people alumni].each do |group|
        data[group].each do |person|
          person["degree"] = words["degrees"].fetch(person["degree"], person["degree"]) if person["degree"]
        end
        data[group].sort_by! do |person|
          year = group == "alumni" ? person["graduation_year"].to_i : 0
          [-year, person["name"].to_s]
        end
      end
      data["outcome_showcase"] = read_outcome_showcase(site, data)
      site.data[locale] = data

      pages.each do |original|
        route = original.data.fetch("permalink")
        if locale == "en"
          page = original
        else
          page = Jekyll::Page.new(site, site.source, File.dirname(original.path), original.name)
          site.pages << page
        end
        page.data.merge!(
          "permalink" => prefix + route, "route" => route, "prefix" => prefix,
          "locale" => locale, "lang" => locale == "en" ? "en" : "zh-CN",
          "other_url" => (locale == "en" ? "/zh" : "") + route, "t" => words
        )
        %w[title description hero_eyebrow hero_description].each do |field|
          key = page.data["#{field}_key"]
          page.data[field] = words.fetch(key) if key
        end
      end
    end
  end
end
