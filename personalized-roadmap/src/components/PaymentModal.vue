<template>
  <div class="modal-overlay" @click.self="closeModal">
    <div class="payment-modal animate-pop">
      <button class="close-btn" @click="closeModal">✕</button>
      
      <div v-if="state === 'input'" class="modal-content">
        <h2 class="modal-title">Complete Upgrade</h2>
        <div class="order-summary">
          <div class="plan-details">
            <span class="plan-name">{{ planName }} Plan</span>
            <span class="plan-price">₹{{ price }}</span>
          </div>
          <div class="secure-badge">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            Secure 256-bit SSL checkout
          </div>
        </div>

        <div class="payment-methods">
          <div class="method-selector">
            <label class="radio-label">
              <input type="radio" name="method" value="upi" v-model="paymentMethod">
              <span class="method-name">UPI / QR</span>
            </label>
            <label class="radio-label">
              <input type="radio" name="method" value="card" v-model="paymentMethod">
              <span class="method-name">Credit/Debit Card</span>
            </label>
          </div>

          <div v-if="paymentMethod === 'upi'" class="method-details upi-details">
            <div class="mock-qr">
              <div class="qr-placeholder">Scan with PhonePe/GPay</div>
            </div>
            <p class="or-divider">OR</p>
            <input type="text" class="input-field" placeholder="Enter UPI ID (e.g. user@okhdfcbank)" v-model="upiId">
          </div>

          <div v-if="paymentMethod === 'card'" class="method-details card-details">
            <input type="text" class="input-field" placeholder="Card Number (Mock: 4242 4242 ...)" maxlength="19">
            <div class="input-row">
              <input type="text" class="input-field" placeholder="MM/YY" maxlength="5">
              <input type="text" class="input-field" placeholder="CVV" maxlength="3">
            </div>
            <input type="text" class="input-field" placeholder="Cardholder Name">
          </div>
        </div>

        <button class="btn-pay" @click="processPayment" :disabled="!canPay">
          Pay ₹{{ price }} Securely
        </button>
        <p class="test-warning">Test Mode: No real money will be charged.</p>
      </div>

      <div v-else-if="state === 'processing'" class="modal-content center-content">
        <div class="spinner"></div>
        <h2 class="processing-text">Processing Payment...</h2>
        <p class="sub-text">Please do not close this window or press back.</p>
      </div>

      <div v-else-if="state === 'success'" class="modal-content center-content success-state">
        <div class="success-icon">✓</div>
        <h2 class="success-text">Payment Successful!</h2>
        <p class="sub-text">Welcome to Pathgen Pro. Your account has been upgraded.</p>
        <button class="btn-pay" @click="finishUpgrade">Start Learning</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  planName: String,
  price: Number
})

const emit = defineEmits(['close', 'success'])

const state = ref('input') // input, processing, success
const paymentMethod = ref('upi')
const upiId = ref('')

const canPay = computed(() => {
  return true
})

const closeModal = () => {
  if (state.value !== 'processing') {
    emit('close')
  }
}

const processPayment = () => {
  state.value = 'processing'
  
  // Simulate network request
  setTimeout(() => {
    state.value = 'success'
    // Perform actual local upgrade
    localStorage.setItem('userRole', 'Pro')
    window.dispatchEvent(new Event('user-settings-changed')) // Trigger re-render in App
  }, 2500)
}

const finishUpgrade = () => {
  emit('success')
  emit('close')
}
</script>

<style scoped>
.modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px); display: flex; justify-content: center; align-items: center; z-index: 1000; }
.payment-modal { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 24px; width: 100%; max-width: 450px; position: relative; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); overflow: hidden; }
.close-btn { position: absolute; top: 20px; right: 20px; background: none; border: none; color: var(--text-secondary); font-size: 1.2rem; cursor: pointer; transition: 0.2s; z-index: 10; }
.close-btn:hover { color: var(--text-primary); transform: scale(1.1); }
.modal-content { padding: 40px; display: flex; flex-direction: column; }
.center-content { align-items: center; justify-content: center; text-align: center; min-height: 450px; }

.modal-title { font-size: 1.5rem; font-weight: 800; color: var(--text-primary); margin: 0 0 24px 0; }
.order-summary { background: var(--bg-tertiary); padding: 20px; border-radius: 16px; margin-bottom: 24px; }
.plan-details { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.plan-name { font-weight: 700; font-size: 1.1rem; color: var(--text-primary); }
.plan-price { font-weight: 800; font-size: 1.5rem; color: var(--accent-color); }
.secure-badge { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--success); font-weight: 600; }

.payment-methods { margin-bottom: 24px; }
.method-selector { display: flex; gap: 12px; margin-bottom: 20px; }
.radio-label { flex: 1; text-align: center; background: var(--bg-tertiary); padding: 12px; border-radius: 12px; cursor: pointer; border: 2px solid transparent; transition: 0.2s; color: var(--text-secondary); font-weight: 600; }
.radio-label input { display: none; }
.radio-label:has(input:checked) { background: rgba(59, 130, 246, 0.1); border-color: #3b82f6; color: #3b82f6; }

.method-details { display: flex; flex-direction: column; gap: 12px; animation: fadeIn 0.3s ease; }
.input-field { background: var(--bg-primary); border: 1px solid var(--border-color); padding: 14px 16px; border-radius: 12px; color: var(--text-primary); font-size: 1rem; transition: 0.2s; }
.input-field:focus { outline: none; border-color: var(--accent-color); box-shadow: 0 0 0 3px rgba(var(--accent-color), 0.2); }
.input-row { display: flex; gap: 12px; }

.mock-qr { background: white; padding: 20px; border-radius: 12px; display: flex; justify-content: center; align-items: center; height: 150px; border: 2px dashed #ccc; }
.qr-placeholder { color: #666; font-weight: bold; }
.or-divider { text-align: center; color: var(--text-secondary); font-size: 0.85rem; font-weight: bold; margin: 0; }

.btn-pay { background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; border: none; padding: 16px; border-radius: 12px; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: 0.2s; margin-top: 10px; }
.btn-pay:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4); }
.btn-pay:disabled { opacity: 0.5; cursor: not-allowed; }
.test-warning { text-align: center; font-size: 0.8rem; color: var(--text-secondary); margin-top: 16px; }

/* Processing State */
.spinner { width: 50px; height: 50px; border: 4px solid var(--bg-tertiary); border-top-color: var(--accent-color); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 24px; }
.processing-text { color: var(--text-primary); margin: 0 0 8px 0; }
.sub-text { color: var(--text-secondary); }

/* Success State */
.success-icon { width: 80px; height: 80px; background: rgba(16, 185, 129, 0.1); color: #10b981; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 3rem; font-weight: bold; margin-bottom: 24px; animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); border: 2px solid #10b981; }
.success-text { color: #10b981; margin: 0 0 12px 0; }

@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pop { from { opacity: 0; transform: scale(0.95) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { transform: scale(0); } to { transform: scale(1); } }
.animate-pop { animation: pop 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
</style>
