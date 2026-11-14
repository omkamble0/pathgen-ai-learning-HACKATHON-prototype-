<template>
  <div class="pricing-page">
    <div class="pricing-container">
      
      <!-- Header -->
      <header class="pricing-header">
        <div class="header-badge">⚡ PATHGEN PLUS</div>
        <h1 class="headline">Unlock Your <span class="text-gold">Full Potential.</span></h1>
        <p class="sub-headline">Choose the perfect tier to accelerate your learning journey. Upgrade anytime as your skills level up.</p>
        
        <!-- Toggle Switch (Monthly / Yearly) -->
        <div class="billing-toggle">
          <span :class="{ active: !isYearly }">Monthly</span>
          <label class="switch">
            <input type="checkbox" v-model="isYearly">
            <span class="slider round"></span>
          </label>
          <span :class="{ active: isYearly }">Yearly <span class="discount-badge">Save 20%</span></span>
        </div>
      </header>

      <!-- 3-Tier Grid -->
      <div class="pricing-grid">
        
        <!-- TIER 1: Base -->
        <div class="pricing-card base-tier">
          <h3 class="tier-name">Explorer</h3>
          <p class="tier-desc">Essential tools to start learning.</p>
          <div class="tier-price">
            <span class="currency">₹</span>
            <span class="amount">0</span>
          </div>
          <ul class="feature-list">
            <li><span class="check">✓</span> 3 Custom Roadmaps</li>
            <li><span class="check">✓</span> Standard Course Catalog</li>
            <li><span class="check">✓</span> Community Support</li>
            <li class="disabled"><span class="cross">✕</span> University Directives Sync</li>
            <li class="disabled"><span class="cross">✕</span> AI Mentor Access</li>
          </ul>
          <button class="btn-tier btn-outline" disabled>Current Plan</button>
        </div>

        <!-- TIER 2: Pro (Highlighted) -->
        <div class="pricing-card pro-tier">
          <div class="popular-badge">MOST POPULAR</div>
          <h3 class="tier-name text-gold">Architect</h3>
          <p class="tier-desc">For serious learners building a career.</p>
          <div class="tier-price">
            <span class="currency">₹</span>
            <span class="amount">{{ isYearly ? '499' : '49' }}</span>
            <span class="period">{{ isYearly ? '/yr' : '/mo' }}</span>
          </div>
          <ul class="feature-list">
            <li><span class="check text-gold">✓</span> Unlimited Roadmaps</li>
            <li><span class="check text-gold">✓</span> Mumbai University Sync</li>
            <li><span class="check text-gold">✓</span> AI Mentor Access (Basic)</li>
            <li><span class="check text-gold">✓</span> Verified Certificates</li>
            <li class="disabled"><span class="cross">✕</span> 1-on-1 Expert Review</li>
          </ul>
          <button class="btn-tier btn-gold" @click="startUpgrade('Architect', isYearly ? 499 : 49)">Upgrade to Architect</button>
        </div>

        <!-- TIER 3: Elite -->
        <div class="pricing-card elite-tier">
          <h3 class="tier-name">Elite</h3>
          <p class="tier-desc">The ultimate technical mastery suite.</p>
          <div class="tier-price">
            <span class="currency">₹</span>
            <span class="amount">{{ isYearly ? '999' : '99' }}</span>
            <span class="period">{{ isYearly ? '/yr' : '/mo' }}</span>
          </div>
          <ul class="feature-list">
            <li><span class="check text-purple">✓</span> Everything in Architect</li>
            <li><span class="check text-purple">✓</span> GPT-4 Powered AI Mentor</li>
            <li><span class="check text-purple">✓</span> 1-on-1 Portfolio Reviews</li>
            <li><span class="check text-purple">✓</span> Enterprise Cloud Sandbox</li>
            <li><span class="check text-purple">✓</span> Priority 24/7 Support</li>
          </ul>
          <button class="btn-tier btn-outline-purple" @click="startUpgrade('Elite', isYearly ? 999 : 99)">Get Elite</button>
        </div>

      </div>
    </div>

    <!-- Payment Modal -->
    <PaymentModal 
      v-if="showPaymentModal" 
      :planName="selectedPlanName" 
      :price="selectedPlanPrice" 
      @close="showPaymentModal = false"
      @success="handlePaymentSuccess"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import PaymentModal from '../components/PaymentModal.vue';

const router = useRouter();
const isYearly = ref(true); // Defaults to yearly for the SaaS pricing psychology

const showPaymentModal = ref(false);
const selectedPlanName = ref('');
const selectedPlanPrice = ref(0);

const startUpgrade = (planName, price) => {
  selectedPlanName.value = planName;
  selectedPlanPrice.value = price;
  showPaymentModal.value = true;
};

const handlePaymentSuccess = () => {
  setTimeout(() => {
    router.push('/dashboard');
  }, 1000);
};
</script>

<style scoped>
.pricing-page {
  min-height: 100vh;
  padding: 80px 5% 100px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  display: flex;
  justify-content: center;
}

.pricing-container {
  max-width: 1100px;
  width: 100%;
}

/* Header Styles */
.pricing-header {
  text-align: center;
  margin-bottom: 60px;
}

.header-badge {
  display: inline-block;
  background: rgba(16, 185, 129, 0.1);
  color: #10B981;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 16px;
}

.headline {
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  margin-bottom: 16px;
}

.text-gold { color: #FBBF24; }
.text-purple { color: #A855F7; }

.sub-headline {
  color: #9CA3AF;
  font-size: 1.15rem;
  max-width: 600px;
  margin: 0 auto 40px;
  line-height: 1.6;
}

/* Billing Toggle */
.billing-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  font-weight: 600;
  color: #6B7280;
}

.billing-toggle span.active {
  color: var(--text-primary);
}

.discount-badge {
  background: rgba(251, 191, 36, 0.15);
  color: #FBBF24;
  font-size: 0.7rem;
  padding: 4px 8px;
  border-radius: 12px;
  margin-left: 8px;
  text-transform: uppercase;
}

/* Switch UI */
.switch { position: relative; display: inline-block; width: 50px; height: 26px; }
.switch input { opacity: 0; width: 0; height: 0; }
.slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #374151; transition: .4s; border-radius: 34px; }
.slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 4px; bottom: 4px; background-color: white; transition: .4s; border-radius: 50%; }
input:checked + .slider { background-color: #FBBF24; }
input:checked + .slider:before { transform: translateX(24px); }

/* Grid & Cards */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  align-items: center; /* This allows the middle card to be taller */
}

.pricing-card {
  background: var(--card-bg);
  border: 1px solid #374151;
  border-radius: 20px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.pricing-card:hover {
  transform: translateY(-8px);
}

.pro-tier {
  border-color: #FBBF24;
  box-shadow: 0 20px 40px rgba(251, 191, 36, 0.1);
  padding: 50px 30px; /* Slightly taller to stand out */
  z-index: 2;
}

.popular-badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: #FBBF24;
  color: #111827;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 6px 16px;
  border-radius: 20px;
  letter-spacing: 1px;
}

.tier-name {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.tier-desc {
  color: #9CA3AF;
  font-size: 0.9rem;
  margin-bottom: 30px;
  min-height: 40px;
}

.tier-price {
  margin-bottom: 30px;
  display: flex;
  align-items: baseline;
}

.currency { font-size: 1.5rem; color: var(--text-secondary); font-weight: 600; margin-right: 4px; }
.amount { font-size: 3.5rem; font-weight: 800; color: var(--text-primary); line-height: 1; }
.period { color: var(--text-secondary); margin-left: 4px; font-weight: 500; }

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 40px 0;
  flex-grow: 1;
}

.feature-list li {
  margin-bottom: 16px;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 12px;
}

.feature-list li.disabled {
  color: #6B7280;
  text-decoration: line-through;
  opacity: 0.7;
}

.check { font-weight: bold; }
.cross { color: var(--text-tertiary); font-weight: bold; }

/* Buttons */
.btn-tier {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-outline {
  background: transparent;
  border: 1px solid #4B5563;
  color: #D1D5DB;
}
.btn-outline:hover { background: rgba(255, 255, 255, 0.05); color: #FFF; }

.btn-gold {
  background: #FBBF24;
  color: #111827;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
}
.btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(251, 191, 36, 0.5); }

.btn-outline-purple {
  background: transparent;
  border: 1px solid #A855F7;
  color: #A855F7;
}
.btn-outline-purple:hover { background: rgba(168, 85, 247, 0.1); }

@media (max-width: 900px) {
  .pricing-grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
  .pro-tier { padding: 40px 30px; } /* Reset height on mobile */
}
</style>
