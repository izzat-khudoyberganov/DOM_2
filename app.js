// DOM - Document Object Model - HTML va JS ni birgalikda ishlatish

// HTML Tag lariga ulanish

// HTML tag lari yordamida ulanish
const title = document.getElementsByTagName("h2");

// class yordamida ulanish
const title_with_class = document.getElementsByClassName("title");

// ID yordamida ulanish
const title_with_ID = document.getElementById("myTitle");

// querySelector, querySelectorAll
// query - so'rash, talab qilish
// selector - tanlab olinuvchi element

const titles = document.querySelector(".title");
console.log(titles);


// JS da HTML taglarini yasash
const picture = document.createElement('img')
picture.setAttribute('src', './nature.webp') 
picture.setAttribute('alt', 'nature img')
picture.setAttribute('width', '300px')
picture.setAttribute('height', '200px')

picture.removeAttribute('alt')

const img_content = document.querySelector('.img_content')
// img_content.appendChild(picture)

const link = document.createElement('a')
link.setAttribute('href', 'https://kun.uz/')
link.textContent = 'Link'
// img_content.appendChild(link)

// createElement - html tag larini yasaydi
// setAttribute - html tag lariga attribute qo'shadi
// removeAttribute - html tag laridagi attribute larni o'chiradi
// textContent - html tag lariga text qo'shadi
// appendChild - html tag larining ichiga boshqa bir html tag ini joylashtiradi


let num = 1
const list = document.querySelector('ol')
while(num <= 1000) {
    const list_item = document.createElement('li')
    list_item.textContent='hiii'
    if(num % 2 == 0) {
        list_item.style.color='red'
    }else {
        list_item.style.color='blue'
    }
    list.appendChild(list_item)
    num=num+1
}