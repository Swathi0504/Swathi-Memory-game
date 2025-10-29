var images = [
    "https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg",
    "https://images.ctfassets.net/440y9b545yd9/5atEcAq0ymbcZs1GzyRbci/0b4b8acf848bf3f5a069ad68d8d160c2/tortoiseshell-cats.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq20AqjsX6cvEmlxi43dob0ujCOIGvw0u2Iw&s",
    "https://s.yimg.com/ny/api/res/1.2/9.ez13hd97geCmln5QN.Fw--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD02OTk7Y2Y9d2VicA--/https://media.zenfs.com/en/pethelpful_915/60f6a84cbcdaf664a9383c0b428d3465",
    "https://i.pinimg.com/736x/14/e7/e4/14e7e4a15494981c85c86ae61d42ecca.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6wWt7JAVoxkZ_A7WSHxXIcWCcLJCrKWO5Q&s",
    "https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2023/10/New-Project-2023-10-04T191940.371.jpg?size=*:900",
    "https://i0.wp.com/www.wildlifenomads.com/wp-content/uploads/2025/08/bottlenose-dolphin.webp?fit=700%2C550&ssl=1"
]

var firstCard = null;
var secondCard = null;
var canFlip = true;
var matches = 0;
var moves = 0;


function startGame() {
    var gameBoard = document.getElementById("game-board");
    gameBoard.innerHTML= ""

    var cardImages = images.concat(images)

    cardImages.sort(function(){
        return Math.random() - 0.5
    })

    for(var i=0; i<cardImages.length; i++) {
        var card = document.createElement('div')
        card.className = 'card';
        card.innerHTML = `<div class="card-front">
                    <img src="./images/multi-color-diagonal-strip-lines-abstract-background_129404-77.jpg" alt="" srcset="">
                 </div>
                 <div class="card-back">
                    <img src="${cardImages[i]}" alt="" srcset="">
                 </div>`
        
        card.onclick = flipCard;
        card.dataset.image = cardImages[i];
        gameBoard.appendChild(card);        
    }

    firstCard=null;
    secondCard=null;
    canFlip=true;
    matches=0;
    moves=0;

    updateStats();
}


function flipCard() {
    if(!canFlip) {
        return;
    }

    if(this.classList.contains("flipped")) return;

    if(this.classList.contains("matched")) return;

    this.classList.add("flipped");

    if(firstCard==null) {
        firstCard = this;
    }
    else {
        secondCard = this;
        canFlip = false;
        moves++;
        updateStats()
        checkMatch()
    }
}

function checkMatch() {
    var match = firstCard.dataset.image == secondCard.dataset.image;

    if(match) {
        setTimeout(function() {
          firstCard.classList.add("matched")
          secondCard.classList.add("matched")
          matches++;
          updateStats()
          resetCards()

          if(matches == 8) {
            endGame()
          }
        },500)
    }
    else {
        setTimeout(function(){
            firstCard.classList.remove("flipped")
            secondCard.classList.remove("flipped")
            resetCards();
        }, 1000)
    }
}


function resetCards() {
    firstCard = null;
    secondCard = null;
    canFlip = true;
}

function updateStats() {
    document.getElementById('moves').textContent = moves;
    document.getElementById('matches').textContent = matches + '/8';
}
 function restart() {
    document.getElementById('winModal').classList.remove('show');
    startGame();
}

function endGame() {
     document.getElementById('winModal').classList.add('show');
}
//startGame();

