import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaTree, 
  FaHeartbeat, 
  FaHandsHelping, 
  FaBook, 
  FaChild, 
  FaEye, 
  FaSeedling, 
  FaUsers,
  FaAmbulance 
} from 'react-icons/fa'

const causes = [
  { icon: <FaHeartbeat />, title: 'Diabetes', desc: 'Support and awareness for diabetes patients and prevention.' },
  { icon: <FaSeedling />, title: 'Environment', desc: 'Protecting nature and promoting sustainability through tree planting and awareness.' },
  { icon: <FaChild />, title: 'Childhood Cancer', desc: 'Support for children and families affected by cancer.' },
  { icon: <FaHandsHelping />, title: 'Hunger', desc: 'Fighting hunger and providing food aid to vulnerable communities.' },
  { icon: <FaEye />, title: 'Vision', desc: 'Programs to improve and restore vision for those in need.' },
  { icon: <FaAmbulance />, title: 'Humanitarian Aid', desc: 'Providing relief and aid during disasters and crises.' },
  { icon: <FaUsers />, title: 'Youth', desc: 'Empowering youth through leadership and development programs.' },
  { icon: <FaTree />, title: 'Disaster Relief', desc: 'Mobilizing support and resources in times of disaster.' },
]

export default function Causes() {
  return (
    <section className="causes-section">
      <h2>Our Causes</h2>
      <div className="causes-grid">
        {causes.map(({ icon, title, desc }, i) => (
          <motion.div
            key={i}
            className="cause-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3, duration: 0.6 }}
          >
            <div className="cause-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

