BEGIN {
  expected["tests"] = expected["pass"] = 3
  expected["fail"] = expected["cancelled"] = expected["skipped"] = expected["todo"] = 0
}

NR == 1 && $0 != "TAP version 13" { invalid = 1 }
/^TAP version / && NR != 1 { invalid = 1 }
/^Bail out!/ { invalid = 1 }

/^(ok|not ok)([[:space:]]|$)/ {
  verdicts++
  prefix = "^ok " verdicts " - [^[:space:]]"
  if (plan || $0 !~ prefix || tolower($0) ~ /[[:space:]]#[[:space:]]*(skip|todo)([[:space:]]|$)/)
    invalid = 1
}

/^1\.\./ {
  if (plan || $0 != "1..3" || verdicts != 3)
    invalid = 1
  plan = 1
}

/^# / && ($2 in expected) {
  if (!plan || seen[$2]++ || $0 != "# " $2 " " expected[$2])
    invalid = 1
}

END {
  for (name in expected)
    if (seen[name] != 1)
      invalid = 1
  exit (invalid || !plan || verdicts != 3)
}
