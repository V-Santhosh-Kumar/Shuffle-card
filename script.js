// $(document).ready(function() {
//     $('#inputBtn').click(function() {
//         var selectedColor = $('#colorInput').val();
//         var newCardHtml = '<div class="card" style="background-color: ' + selectedColor + ';"></div>';
//         $('.cardbody-output').append(newCardHtml);
//     });
// });


const cardOutput = $('#cardOutput')
const colorInput = $('#colorInput')
const inputBtn = $('#inputBtn')
const txtColor = $('#txtColor')
const shuffleBtn = $('#shuffleBtn')
let colorList = []

$('#inputBtn').on('click', function (event) {
    event.preventDefault()
    let value = colorInput.val()
    colorList.push(value)

    let txtColor = value.includes('0') ? 'white' : 'black';

    let div = $(`<div class="cardOutput" data-color="${value}" style="background-color:${value} ; display: flex; justify-content: center ; align-items:center" >
                 <h6 style="color:${txtColor}">${value}</h6>
                 </div>`);
    div.css('width', '100px')
    div.css('height', '100px')

    console.log(value)

    cardOutput.append(div)
})

let sortedElements = []

$('#shuffleBtn').on('click', function (event) {
    let sortableList =  colorList.sort()
    
    const allCards = document.querySelectorAll('#cardOutput div')
    
    
    
    
    
    sortableList.forEach(color => {
        allCards.forEach(card => {
            let cardColor = card.dataset.color

            if (color === cardColor) {
                sortedElements.push(card)
            }
        });
    });

    cardOutput.html('')
    cardOutput.append(sortedElements)
})


