// The latest release, linked (never hotlinked or mirrored). Update with
// each release: `gh release view -R ViniZap4/lumi`.
const tag = 'v0.1.0';
const base = `https://github.com/ViniZap4/lumi/releases/download/${tag}/`;

export const release = {
  tag,
  version: tag.slice(1),
  date: '23 de novembro de 2026',
  page: `https://github.com/ViniZap4/lumi/releases/tag/${tag}`,
  sums: 'SHA256SUMS.txt',
  url: (file: string) => base + file,
  assets: [
    { os: 'macOS', what: 'App universal (Apple Silicon + Intel), macOS 14+', file: `Lumi_${tag}_macos_universal.dmg` },
    { os: 'Terminal · macOS', what: 'Apple Silicon (arm64)', file: `lumi-tui_${tag}_darwin_arm64.tar.gz` },
    { os: 'Terminal · macOS', what: 'Intel (amd64)', file: `lumi-tui_${tag}_darwin_amd64.tar.gz` },
    { os: 'Terminal · Linux', what: 'x86_64', file: `lumi-tui_${tag}_linux_amd64.tar.gz` },
    { os: 'Terminal · Linux', what: 'ARM64', file: `lumi-tui_${tag}_linux_arm64.tar.gz` },
    { os: 'Terminal · Windows', what: 'x86_64', file: `lumi-tui_${tag}_windows_amd64.zip` },
  ],
};
