<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonSpinner } from '@ionic/vue'

interface Crypto {
    rank: string
    name: string
    symbol: string
    price_usd: string
}

const cryptos = ref<Crypto[]>([])
const loading = ref(true)

const fetchCrypto = async () => {
    loading.value = true
    try {
        const res = await fetch("https://api.coinlore.net/api/tickers/")
        const data = await res.json()
        cryptos.value = data.data
    } catch (e) {
        console.error(e)
    } finally {
        loading.value = false
    }
}

onMounted(fetchCrypto)
</script>

<template>
    <ion-page>

        <ion-header>
            <ion-toolbar>
                <ion-title style="text-align:center;">Crypto List</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-content>

            <div class="top-button">
                <ion-button color="primary" @click="fetchCrypto">Refresh</ion-button>
            </div>

            <ion-spinner v-if="loading" class="loading"></ion-spinner>

            <div v-else class="list-container">

                <div v-for="c in cryptos" :key="c.rank" class="crypto-item">
                    <div class="col-rank">
                        <small>Rank</small>
                        <div class="rank-num">{{ c.rank }}</div>
                    </div>

                    <div class="col-name">
                        <small>{{ c.name }}</small>
                        <div class="symbol">{{ c.symbol }}</div>
                    </div>

                    <div class="col-price">
                        <small>USD</small>
                        <div class="price">{{ c.price_usd }}</div>
                    </div>
                </div>

            </div>

        </ion-content>

    </ion-page>
</template>


<style scoped>
.top-button {
    display: flex;
    justify-content: center;
    margin: 16px 0;
}

.loading {
    display: block;
    margin: 40px auto;
}

.list-container {
    padding: 0 12px;
}

.crypto-item {
    display: grid;
    grid-template-columns: 60px auto 100px;
    align-items: center;

    background: #fff7d5;
    border: 1px solid #e2d9b7;
    border-radius: 8px;

    margin-bottom: 12px;
    padding: 12px;
}

.col-rank {
    text-align: left;
}

.col-name {
    text-align: center;
}

.col-price {
    text-align: right;
}

.rank-num,
.symbol,
.price {
    font-size: 1.3rem;
    font-weight: bold;
}

/* Small labels */
small {
    font-size: 0.75rem;
    opacity: 0.7;
}
</style>
