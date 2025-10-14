'use client'

import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { useWallet } from '@solana/wallet-adapter-react'
import { Upload, Eye, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function CreateNFT() {
  const { connected } = useWallet()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: null as File | null,
    attributes: [{ trait_type: '', value: '' }]
  })
  const [preview, setPreview] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, image: file })
      const reader = new FileReader()
      reader.onload = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const addAttribute = () => {
    setFormData({
      ...formData,
      attributes: [...formData.attributes, { trait_type: '', value: '' }]
    })
  }

  const updateAttribute = (index: number, field: string, value: string) => {
    const newAttributes = [...formData.attributes]
    newAttributes[index] = { ...newAttributes[index], [field]: value }
    setFormData({ ...formData, attributes: newAttributes })
  }

  const mintNFT = async () => {
    if (!connected) {
      toast.error('Please connect your wallet first')
      return
    }
    
    toast.success('NFT minting initiated! (Demo)')
    // Actual Solana minting logic would go here
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Create Your NFT</span>
            </h1>
            <p className="text-xl text-white/70">
              Mint unique digital assets on the Solana blockchain
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-xl p-6"
            >
              <h2 className="text-2xl font-semibold text-white mb-6">NFT Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white/80 mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                    placeholder="Enter NFT name"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                    placeholder="Describe your NFT"
                  />
                </div>

                <div>
                  <label className="block text-white/80 mb-2">Image</label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <Upload className="h-12 w-12 text-white/50 mx-auto mb-2" />
                      <p className="text-white/70">Click to upload image</p>
                    </label>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-white/80">Attributes</label>
                    <button
                      onClick={addAttribute}
                      className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                      + Add Attribute
                    </button>
                  </div>
                  {formData.attributes.map((attr, index) => (
                    <div key={index} className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={attr.trait_type}
                        onChange={(e) => updateAttribute(index, 'trait_type', e.target.value)}
                        placeholder="Trait type"
                        className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                      />
                      <input
                        type="text"
                        value={attr.value}
                        onChange={(e) => updateAttribute(index, 'value', e.target.value)}
                        placeholder="Value"
                        className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-xl p-6"
            >
              <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                <Eye className="h-6 w-6 mr-2" />
                Preview
              </h2>
              
              <div className="bg-white/5 rounded-lg p-4 mb-6">
                {preview ? (
                  <img src={preview} alt="NFT Preview" className="w-full h-64 object-cover rounded-lg" />
                ) : (
                  <div className="w-full h-64 bg-white/10 rounded-lg flex items-center justify-center">
                    <p className="text-white/50">No image uploaded</p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white">
                  {formData.name || 'Untitled NFT'}
                </h3>
                <p className="text-white/70">
                  {formData.description || 'No description provided'}
                </p>
                
                {formData.attributes.some(attr => attr.trait_type && attr.value) && (
                  <div>
                    <h4 className="text-white/80 font-medium mb-2">Attributes</h4>
                    <div className="space-y-1">
                      {formData.attributes
                        .filter(attr => attr.trait_type && attr.value)
                        .map((attr, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-white/60">{attr.trait_type}</span>
                            <span className="text-white">{attr.value}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={mintNFT}
                className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all"
              >
                <Sparkles className="h-5 w-5" />
                <span>Mint NFT</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  )
}