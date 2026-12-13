import fs from 'node:fs';
import path from 'node:path';

const SOURCE_DIR = 'C:\\Users\\33442\\.gemini\\antigravity\\scratch\\music_moodboard';
const TARGET_PUBLIC_AUDIO = path.resolve('public/moodboard/audio');
const TARGET_PUBLIC_COVERS = path.resolve('public/moodboard/covers');
const TARGET_JSON = path.resolve('src/data/moodboard.json');

// 精选与齐伊小刊气质契合的曲目 ID（传 --all 参数可同步全部本地曲目）
const CURATED_IDS = [
  '20261210_131446_e73f', // 晨曦足迹 · 清晨钢琴弦乐 76BPM
  '20261210_130613_eeac', // 四季画布与口琴 · 窗边口琴钢琴弦乐 92BPM
  '20261207_070435_bed6', // 树影下乘风向远方 · 午后树影吉他女声
  '20261210_132039_8a80', // 杏花落时闻海鸣 · 渔港码头木站台 76BPM
  '20261210_123729_5188', // 樱落电车轨 · 春日黄昏电车与樱花
  '20261210_125651_c8f3', // 绯色天空的指引 · 雨后初晴霞光
];

const syncAll = process.argv.includes('--all');
const dataPath = path.join(SOURCE_DIR, 'data.json');

if (!fs.existsSync(dataPath)) {
  console.error(`未找到声音情绪库数据文件: ${dataPath}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const clips = Array.isArray(raw.clips) ? raw.clips : [];

const localClips = clips.filter((c) => c.kind === 'local' && c.file);
const selected = syncAll
  ? localClips
  : CURATED_IDS.map((id) => localClips.find((c) => c.id === id)).filter(Boolean);

fs.mkdirSync(TARGET_PUBLIC_AUDIO, { recursive: true });
fs.mkdirSync(TARGET_PUBLIC_COVERS, { recursive: true });
fs.mkdirSync(path.dirname(TARGET_JSON), { recursive: true });

const output = [];

for (const clip of selected) {
  const audioRel = clip.file.replace(/^audio[\\/]/, '');
  const srcAudio = path.join(SOURCE_DIR, clip.file);
  if (!fs.existsSync(srcAudio)) {
    console.warn(`跳过缺失音频: ${srcAudio}`);
    continue;
  }

  const destAudio = path.join(TARGET_PUBLIC_AUDIO, path.basename(audioRel));
  fs.copyFileSync(srcAudio, destAudio);

  let coverUrl = '';
  if (clip.cover) {
    const srcCover = path.join(SOURCE_DIR, clip.cover);
    if (fs.existsSync(srcCover)) {
      const coverName = path.basename(clip.cover);
      const destCover = path.join(TARGET_PUBLIC_COVERS, coverName);
      fs.copyFileSync(srcCover, destCover);
      coverUrl = `/moodboard/covers/${coverName}`;
    }
  }

  output.push({
    id: clip.id,
    title: clip.title || '未命名片段',
    audioUrl: `/moodboard/audio/${path.basename(audioRel)}`,
    coverUrl,
    prompt: clip.prompt || '',
    scene: clip.scene || '',
    emotion: clip.emotion || '',
    timbre: clip.timbre || '',
    use: clip.use || '',
    tags: Array.isArray(clip.tags) ? clip.tags : [],
    bpm: clip.bpm ?? null,
    key: clip.key || '',
    energy: clip.energy || 'mid',
    duration: clip.duration ?? null,
    artist: clip.source?.artist || '',
    song: clip.source?.song || '',
  });
}

fs.writeFileSync(TARGET_JSON, JSON.stringify(output, null, 2), 'utf-8');
console.log(`已同步 ${output.length} 首声音情绪库曲目 -> ${TARGET_JSON}`);
