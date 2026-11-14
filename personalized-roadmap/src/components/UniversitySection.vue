<template>
  <section class="university-gateway">
    <div class="gateway-card">
      <div class="gateway-content">
        <div class="badge">🏛️ OFFICIAL INTEGRATION</div>
        <h2 class="gateway-title">Mumbai <span class="text-gold">University</span> Hub</h2>
        <p class="gateway-desc">
          Stop juggling PDFs. We've digitized the official Mumbai University curriculum. Select your branch, calculate your credits, and sync your exact semester syllabus directly into PathGen.
        </p>
        <button class="btn-gold" @click="router.push('/university')">
          Enter University Hub &rarr;
        </button>
      </div>
      
      <!-- Sleek abstract pattern on the right side -->
      <div class="gateway-visual">
        <div class="abstract-grid"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style scoped>
.university-gateway {
  padding: 60px 0 100px;
  width: 100%;
}

.gateway-card {
  background: linear-gradient(145deg, #111827, #1F2937);
  border: 1px solid #374151;
  border-radius: 24px;
  padding: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.gateway-content {
  max-width: 600px;
  z-index: 2;
}

.badge {
  display: inline-block;
  background: rgba(251, 191, 36, 0.1);
  color: #FBBF24;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 20px;
}

.gateway-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #F3F4F6;
  margin-bottom: 16px;
  line-height: 1.2;
}

.text-gold {
  color: #FBBF24;
}

.gateway-desc {
  color: #9CA3AF;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 32px;
}

.btn-gold {
  background: #FBBF24;
  color: #111827;
  border: none;
  padding: 14px 28px;
  font-size: 1.05rem;
  font-weight: 700;
  border-radius: 30px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
}

.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(251, 191, 36, 0.5);
}

/* Abstract visual for the right side of the banner */
.gateway-visual {
  position: absolute;
  right: -5%;
  top: -20%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.05) 0%, transparent 70%);
  z-index: 1;
  pointer-events: none;
}

.abstract-grid {
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 30px 30px;
  transform: rotate(15deg);
}

@media (max-width: 900px) {
  .gateway-card {
    flex-direction: column;
    padding: 32px;
    text-align: center;
  }
  .gateway-visual {
    display: none;
  }
}
</style>