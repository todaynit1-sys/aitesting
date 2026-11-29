// Fill these in when the channel and episode URLs are confirmed.
const youtube = {
  channelUrl: '',
  episodeId: '',
};

const promptSwitch = document.querySelector('.prompt-switch');
const promptExamples = document.querySelectorAll('.prompt-example');
const copyRow = document.querySelector('.copy-row');
const copyButton = document.querySelector('#copy-prompt');
const copyStatus = document.querySelector('#copy-status');

function selectPrompt() {
  const selected = promptSwitch.querySelector('input:checked').value;
  for (const example of promptExamples) {
    example.hidden = example.id !== selected;
  }
  copyStatus.textContent = '';
}

promptSwitch.addEventListener('change', selectPrompt);
selectPrompt();
promptSwitch.hidden = false;
copyRow.hidden = false;

copyButton.addEventListener('click', async () => {
  const prompt = document.querySelector('.prompt-example:not([hidden]) .prompt-text');
  copyStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    if (!prompt.closest('[hidden]')) copyStatus.textContent = '질문을 복사했어요.';
  } catch {
    if (prompt.closest('[hidden]')) return;
    const selection = window.getSelection();
    selection.selectAllChildren(prompt);
    copyStatus.textContent = '질문을 선택했어요. 복사 단축키나 메뉴를 사용해 주세요.';
  }
});

if (youtube.channelUrl) {
  for (const link of document.querySelectorAll('[data-youtube]')) {
    link.href = youtube.channelUrl;
    link.querySelector('[data-youtube-label]').textContent = '유튜브 채널 보기';
    link.hidden = false;
  }
}

if (/^[\w-]{11}$/.test(youtube.episodeId)) {
  const art = document.querySelector('#episode-art');
  const status = document.querySelector('#episode-status');
  const link = document.querySelector('#episode-link');
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'button episode-play';
  play.textContent = '0편 재생하기';
  art.append(play);
  status.textContent = '유튜브 영상';
  link.href = `https://www.youtube.com/watch?v=${youtube.episodeId}`;
  link.textContent = '유튜브에서 0편 보기';

  play.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${youtube.episodeId}?autoplay=1`;
    frame.title = 'AI 기본기 0편 · 같은 질문에 AI 답은 왜 매번 다를까?';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    art.replaceChildren(frame);
    frame.focus();
  });
}
