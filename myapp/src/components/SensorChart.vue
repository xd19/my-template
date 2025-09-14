<template>
  <div>
    <h1>Sensor Data Chart</h1>

    <div style="margin-bottom: 10px;">
      <label>
        <input type="radio" value="asc" v-model="sortOrder" /> เก่าก่อน (ล่าสุดขวา)
      </label>
    </div>
    <button @click="fetchData" :disabled="loading">
      {{ loading ? "Loading..." : "Refresh" }}
    </button>

    <canvas ref="chartRef" width="800" height="400"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue"
import Chart from "chart.js/auto"

const sensorData = ref([])
const chartRef = ref(null)
const chart = ref(null)
const loading = ref(false)
const sortOrder = ref("asc") // ✅ ค่าเริ่มต้น: เก่าก่อน (ล่าสุดอยู่ขวา)

const fetchData = async () => {
  loading.value = true
  try {
    const res = await fetch("http://localhost:3000/api/sdata")
    const data = await res.json()
    sensorData.value = data
    await nextTick()
    createChart()
  } catch (error) {
    console.error("Error:", error)
  } finally {
    loading.value = false
  }
}

const createChart = () => {
  if (chart.value) {
    chart.value.destroy()
  }

  // ✅ เรียงตามค่า sortOrder
  const sortedData = [...sensorData.value].sort((a, b) => {
    const dateA = new Date(a.datetime)
    const dateB = new Date(b.datetime)
    return sortOrder.value === "asc" ? dateA - dateB : dateB - dateA
  })

  const labels = sortedData.map(item =>
    item.datetime ? new Date(item.datetime).toLocaleString("th-TH") : "N/A"
  )
  const values = sortedData.map(item => item.value ?? 0)

  chart.value = new Chart(chartRef.value, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Sensor Value",
          data: values,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37, 99, 235, 0.1)",
          borderWidth: 2,
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  })
}

// โหลดครั้งแรก
onMounted(fetchData)
</script>