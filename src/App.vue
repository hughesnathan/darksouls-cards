<template>
  <div class="container">
    <h1>Dark Souls III Bosses</h1>

    <div class="grid">
      <div v-for="card in cards" :key="card.id" class="flip-card" @click="flipCard(card)">
        <div class="flip-card-inner" :class="{ flipped: card.flipped }">
          <div class="flip-card-front">
            <Card>
              <template #title>{{ card.name }}</template>
              <template #content>
                <img :src="card.image" alt="" class="card-image" />
                <p>{{ card.title }}</p>
                <small>(Click to reveal lore)</small>
              </template>
            </Card>
          </div>
          <div class="flip-card-back">
            <Card>
              <template #title>{{ card.name }}</template>
              <template #content>
                <p>{{ card.lore }}</p>
              </template>
            </Card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import Card from 'primevue/card'

import AbyssWatchersImg from './assets/Abyss_Watchers.jpg'
import DancerOfTheBorealValleyImg from './assets/Dancer_of_the_Boreal_Valley.jpg'
import LorianImg from './assets/Lorian.jpg'
import LothricImg from './assets/Lothric.jpg'
import NamelessKingImg from './assets/Nameless_King.jpg'
import PontiffSulyvahnImg from './assets/Pontiff_Sulyvahn.jpg'
import SlaveKnightGaelImg from './assets/slave_knight_gael.jpg'
import SoulOfCinderImg from './assets/Soul_of_Cinder.jpg'

const cards = reactive([
  {
    id: 1,
    name: 'Soul of Cinder',
    title: 'The Final Lord',
    lore: 'The living form of every champion who ever linked the First Flame.',
    image: SoulOfCinderImg,
    flipped: false,
  },
  {
    id: 2,
    name: 'Abyss Watchers',
    title: 'Undead Legion',
    lore: 'A legion sworn to hunt the Abyss, even if they must fight each other.',
    image: AbyssWatchersImg,
    flipped: false,
  },
  {
    id: 3,
    name: 'Pontiff Sulyvahn',
    title: 'Tyrant of Irithyll',
    lore: 'The ruthless ruler who seized control of Irithyll.',
    image: PontiffSulyvahnImg,
    flipped: false,
  },
  {
    id: 4,
    name: 'Nameless King',
    title: 'God of War',
    lore: 'A forgotten god who rides a stormdrake high above Archdragon Peak.',
    image: NamelessKingImg,
    flipped: false,
  },
  {
    id: 5,
    name: 'Dancer of the Boreal Valley',
    title: 'Outrider Knight',
    lore: 'A silent knight who moves with eerie grace.',
    image: DancerOfTheBorealValleyImg,
    flipped: false,
  },
  {
    id: 6,
    name: 'Lorian',
    title: 'Elder Prince',
    lore: 'The crippled prince who protects his brother with a flaming greatsword.',
    image: LorianImg,
    flipped: false,
  },
  {
    id: 7,
    name: 'Lothric',
    title: 'Younger Prince',
    lore: 'The prince who refused to link the fire.',
    image: LothricImg,
    flipped: false,
  },
  {
    id: 8,
    name: 'Slave Knight Gael',
    title: 'Bearer of the Dark Soul',
    lore: 'A wandering knight who fought until the end of the world.',
    image: SlaveKnightGaelImg,
    flipped: false,
  },
])

function flipCard(card) {
  card.flipped = !card.flipped
}
</script>

<style>
body {
  background: #0a0a0a url('https://i.imgur.com/JbG7oFX.jpg') center/cover no-repeat;
  font-family: 'Cinzel', serif;
  color: #e8e6e3;
  margin: 0;
  padding: 0;
}

h1 {
  font-family: 'Cinzel', serif;
  font-size: 2.5rem;
  color: #d4af37;
  text-shadow: 1px 1px 3px #000;
  margin-bottom: 30px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.flip-card {
  perspective: 1000px;
  height: 250px;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flipped {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}

.flip-card-back {
  transform: rotateY(180deg);
}

.p-card {
  background-color: #0b0b0b !important;
  border: 2px solid #c9a227;
  border-radius: 10px;
  color: #e8e6e3;
  box-shadow: 0 0 10px rgba(201, 162, 39, 0.4);
}

.p-card-title {
  color: #d4af37;
  font-weight: bold;
  text-shadow: 1px 1px 2px #000;
  font-family: 'Cinzel', serif;
}

.p-card-content {
  color: #ddd;
  font-family: 'Cinzel', serif;
}

.flip-card:hover .p-card {
  box-shadow:
    0 0 20px rgba(212, 175, 55, 0.8),
    0 0 40px rgba(212, 175, 55, 0.5);
  transform: scale(1.03);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}

.card-image {
  width: 100%;
  max-height: 120px;
  border-radius: 5px;
  margin-bottom: 10px;
  object-fit: contain;
  display: block;
}
</style>
