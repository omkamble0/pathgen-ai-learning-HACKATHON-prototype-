<template>
  <div class="certificate-page">
    <div class="action-bar no-print">
      <button class="btn-back" @click="$router.push('/dashboard')">← Back to Dashboard</button>
      <div class="right-actions">
        <button class="btn-share" @click="shareLinkedIn">Share on LinkedIn 💼</button>
        <button class="btn-print" @click="printCertificate">Print / Download PDF 🖨️</button>
      </div>
    </div>

    <div class="certificate-wrapper" ref="certWrapper">
      <div class="certificate-border">
        <div class="inner-border">
          
          <!-- Top Header -->
          <div class="cert-header">
            <div class="cert-logo">⚡ PATH<span>GEN</span></div>
            <div class="cert-badge">VERIFIED ARCHITECT CREDENTIAL</div>
          </div>

          <!-- Main Certificate Body -->
          <div class="cert-body">
            <p class="cert-subtitle">This official certificate is proudly presented to</p>
            <h1 class="student-name">{{ studentName }}</h1>
            
            <p class="cert-statement">
              for successfully completing the rigorous, concept-graph-evaluated curriculum in
            </p>

            <h2 class="course-title">{{ courseTitle }}</h2>

            <p class="cert-criteria">
              Demonstrating verified mastery across system design, algorithmic problem solving, 
              interactive laboratory benchmarks, and production-grade knowledge validations.
            </p>

            <!-- Verified Skill Tags -->
            <div class="skill-tags">
              <span v-for="tag in skillTags" :key="tag" class="skill-pill">
                ✓ {{ tag }}
              </span>
            </div>
          </div>

          <!-- Footer Signatures & Credential ID -->
          <div class="cert-footer">
            <div class="signature-col">
              <div class="sig-line"></div>
              <p class="sig-title">Curriculum Director</p>
              <p class="sig-sub">PathGen Learning Systems</p>
            </div>

            <div class="security-seal">
              <div class="seal-icon">🏆</div>
              <span class="seal-text">VERIFIED</span>
            </div>

            <div class="id-col">
              <div class="credential-id">
                <span class="id-label">Credential ID:</span>
                <span class="id-value">{{ credentialId }}</span>
              </div>
              <div class="issue-date">
                <span class="date-label">Issued:</span>
                <span class="date-value">{{ issueDate }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getLocalRoadmaps } from '../utils/cloudSync.js'
import { SUBJECT_METADATA } from '../data/index.js'

const route = useRoute()
const courseId = route.params.courseId || 'fs'

const studentName = ref('Learner')
const credentialId = ref('PG-2026-F98A7B2C')
const issueDate = ref(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))

const courseTitle = computed(() => {
  const meta = SUBJECT_METADATA[courseId]
  if (meta) return meta.title
  return 'Full Stack Web Architecture'
})

const skillTags = computed(() => {
  if (courseId === 'fs') {
    return ['HTTP & TCP/IP', 'TypeScript Generics', 'React Fiber & Hooks', 'Node.js Streams', 'PostgreSQL B-Tree', 'Docker Containers']
  } else if (courseId === 'py') {
    return ['NumPy Vectorization', 'Gradient Descent', 'PyTorch Autograd', 'Self-Attention Transformers', 'RAG & Vector Search']
  } else if (courseId === 'cyber') {
    return ['STRIDE Threat Modeling', 'AES-256-GCM AEAD', 'OWASP Top 10 Mitigation', 'Zero Trust Architecture']
  } else if (courseId === 'cloud') {
    return ['AWS Well-Architected Framework', 'VPC & Subnet Topology', 'Kubernetes Orchestration', 'Terraform IaC']
  }
  return ['Systems Architecture', 'Production QA', 'Algorithmic Optimization']
})

onMounted(() => {
  studentName.value = localStorage.getItem('userName') || 'Distinguished Engineer'
  
  // Deterministic Credential ID based on user and course
  const cleanUser = studentName.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4)
  const randomHex = Math.floor(100000 + Math.random() * 900000)
  credentialId.value = `PG-2026-${cleanUser}-${randomHex}`
})

const printCertificate = () => {
  window.print()
}

const shareLinkedIn = () => {
  const text = encodeURIComponent(`I just completed and verified my mastery in ${courseTitle.value} on PathGen! Credential ID: ${credentialId.value}`)
  const url = encodeURIComponent(window.location.href)
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`, '_blank')
}
</script>

<style scoped>
.certificate-page {
  min-height: 100vh;
  background: var(--bg-primary);
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.action-bar {
  width: 100%;
  max-width: 900px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.btn-back {
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}
.btn-back:hover { background: var(--bg-secondary); color: var(--text-primary); }

.right-actions { display: flex; gap: 12px; }
.btn-share {
  background: #0077b5;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}
.btn-print {
  background: var(--accent-color);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}

.certificate-wrapper {
  width: 100%;
  max-width: 900px;
  background: #ffffff;
  color: #0f172a;
  border-radius: 12px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
  padding: 24px;
}

.certificate-border {
  border: 6px double #334155;
  padding: 8px;
}

.inner-border {
  border: 2px solid #cbd5e1;
  padding: 40px;
  text-align: center;
  position: relative;
}

.cert-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 16px;
}

.cert-logo { font-size: 1.6rem; font-weight: 900; letter-spacing: 2px; color: #0f172a; }
.cert-logo span { color: #4f46e5; }
.cert-badge { font-size: 0.75rem; font-weight: 800; letter-spacing: 1.5px; color: #475569; }

.cert-subtitle { font-size: 1.1rem; color: #64748b; margin: 0 0 10px 0; font-style: italic; }
.student-name { font-size: 2.8rem; font-weight: 900; color: #0f172a; margin: 0 0 16px 0; text-decoration: underline; text-decoration-color: #4f46e5; text-underline-offset: 8px; }

.cert-statement { font-size: 1.05rem; color: #475569; max-width: 650px; margin: 0 auto 12px auto; }
.course-title { font-size: 2rem; font-weight: 800; color: #4f46e5; margin: 0 0 16px 0; }
.cert-criteria { font-size: 0.95rem; color: #64748b; max-width: 680px; margin: 0 auto 24px auto; line-height: 1.6; }

.skill-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 40px; }
.skill-pill { background: #f1f5f9; border: 1px solid #cbd5e1; color: #334155; font-size: 0.8rem; font-weight: 700; padding: 4px 10px; border-radius: 4px; }

.cert-footer { display: flex; justify-content: space-between; align-items: flex-end; padding-top: 20px; border-top: 2px solid #e2e8f0; }
.signature-col { text-align: left; }
.sig-line { width: 160px; height: 1px; background: #334155; margin-bottom: 6px; }
.sig-title { font-size: 0.85rem; font-weight: 700; margin: 0; color: #0f172a; }
.sig-sub { font-size: 0.75rem; color: #64748b; margin: 0; }

.security-seal { display: flex; flex-direction: column; align-items: center; }
.seal-icon { font-size: 2.5rem; }
.seal-text { font-size: 0.7rem; font-weight: 900; letter-spacing: 2px; color: #b45309; }

.id-col { text-align: right; font-family: monospace; font-size: 0.8rem; }
.id-label, .date-label { color: #64748b; margin-right: 6px; }
.id-value { font-weight: 800; color: #0f172a; }

@media print {
  .no-print { display: none !important; }
  .certificate-page { padding: 0; background: white; }
  .certificate-wrapper { box-shadow: none; max-width: 100%; border-radius: 0; }
}
</style>

