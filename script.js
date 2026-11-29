const times = [25, 5, 15];
let mode = 0, left = 25 * 60, timer = null, count = 0;
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const $ = id => document.getElementById(id); 

function draw() {
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    $('time').textContent = m + ':' + s;
    document.title = m + ':' + s + ' ChronoTask';
}

function stop() {
    clearInterval(timer);
    timer = null;
    $('start').textContent = 'Start';
}

function setMode(i) {
    stop();
    mode = i;
    left = times[i] * 60;
    document.querySelectorAll('.tabs button').forEach((b, j) => b.classList.toggle('active', j === i));
    $('status').textContent = i === 0 ? 'Focus time.' : 'Take a break.';
    draw();
}

function toggle() {
    if (timer) { stop(); $('start').textContent = 'Resume'; return; }
    $('start').textContent = 'Pause';
    timer = setInterval(() => {
        left--;
        draw();
        if (left <= 0) {
            stop();
            if (mode === 0) { count++; $('count').textContent = count; }
            $('status').textContent = mode === 0 ? 'Session done. Take a break.' : 'Break over.';
        }
    }, 1000);
}

function reset() {
    stop();
    left = times[mode] * 60;
    draw();
}

function save() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    render();
}

function render() {
    $('list').innerHTML = '';
    tasks.forEach((t, i) => {
        const li =document.createElement('li');
        li.textContent = t.text;
        if (t.done) li.className ='done';
        li.onclick = () => { t.done = !t.done; save(); };
        const x = document.createElement('button');
        x.textContent = 'x';
        x.onclick = e => { e.stopPropagation(); tasks.splice(i, 1); save(); };
        li.append(x);
        $('list').append(li);
    });
}

$('form').onsubmit = e => {
    e.preventDefault();
    const v = $('input').value.trim();
    if (v) { tasks.push({ text: v, done: false }); $('input').value = ''; save(); }
};

render();