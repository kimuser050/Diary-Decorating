const stickers = document.querySelectorAll('.side-box img');
const content = document.querySelector('.content');

stickers.forEach(img => {
    img.addEventListener('click', () => {
        const clone = img.cloneNode(true);
        clone.classList.add('sticker');
        clone.style.position = 'absolute';
        clone.style.top = '10px';
        clone.style.left = '10px';
        clone.style.width = '100px';
        clone.style.height = '100px';
        clone.style.cursor = 'move';
        clone.style.zIndex = 10;

        content.appendChild(clone);

        dragElement(clone);
        resizeElement(clone);
        removeElement(clone);
    });
});

// 안정적인 드래그 기능
function dragElement(el) {
    let offsetX = 0, offsetY = 0;

    const dragMouseMove = (e) => {
        el.style.left = (e.clientX - offsetX) + "px";
        el.style.top = (e.clientY - offsetY) + "px";
    }

    const dragMouseUp = () => {
        document.removeEventListener('mousemove', dragMouseMove);
        document.removeEventListener('mouseup', dragMouseUp);
    }

    el.addEventListener('mousedown', (e) => {
        e.preventDefault();
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        document.addEventListener('mousemove', dragMouseMove);
        document.addEventListener('mouseup', dragMouseUp);
    });
}

// 확대/축소 기능
function resizeElement(el) {
    el.onwheel = function(e) {
        e.preventDefault();
        let width = el.offsetWidth;
        let height = el.offsetHeight;
        if(e.deltaY < 0) {
            width *= 1.1;
            height *= 1.1;
        } else {
            width *= 0.9;
            height *= 0.9;
        }
        el.style.width = width + "px";
        el.style.height = height + "px";
    }
}

// 삭제 기능
function removeElement(el) {
    el.addEventListener('dblclick', () => {
        el.remove();
    });
}

