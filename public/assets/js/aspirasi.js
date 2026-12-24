const mode = new URLSearchParams(location.search).get('mode')
if (!location.hash && ['aspirasi', 'pendampingan', 'pengaduan'].includes(mode))
  location.hash = mode
