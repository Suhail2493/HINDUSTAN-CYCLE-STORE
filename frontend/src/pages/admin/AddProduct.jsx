import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { PlusCircle, ArrowLeft, Bike, Image as ImageIcon, Link as LinkIcon, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const AddProduct = () => {
    const navigate = useNavigate();
    const { success, error } = useToast();
    const [imageType, setImageType] = useState('URL'); // URL or FILE
    const [files, setFiles] = useState([]);
    const [mediaUrlsInput, setMediaUrlsInput] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        brand: '',
        stockQuantity: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
            
            const data = new FormData();
            data.append('name', formData.name);
            data.append('description', formData.description);
            data.append('price', formData.price);
            data.append('category', formData.category);
            data.append('brand', formData.brand);
            data.append('stockQuantity', formData.stockQuantity);
            data.append('imageType', imageType);

            if (imageType === 'FILE') {
                files.forEach(f => data.append('mediaFiles', f));
            } else {
                const urls = mediaUrlsInput.split(',').map(s => s.trim()).filter(Boolean);
                urls.forEach(u => data.append('mediaUrls', u));
                if (urls.length > 0) data.append('imageUrl', urls[0]);
            }

            await axios.post(`${API_URL}/api/products`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            success('Product added successfully!');
            navigate('/admin/dashboard');
        } catch (err) {
            console.error('Error adding product', err);
            error('Failed to add product');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ background: 'var(--bg-base)', minHeight: '100vh' }}>
            <div style={{ height: '72px' }} />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                
                {/* Header */}
                <div className="mb-10">
                    <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-400 mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </Link>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                            <PlusCircle className="w-5 h-5" />
                        </div>
                        <h1 className="font-['Outfit'] text-3xl sm:text-4xl font-black text-gray-900">Add New Product</h1>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Add a new bicycle or accessory to your store catalog.</p>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card glow-border p-6 sm:p-10"
                >
                    <form onSubmit={handleSubmit} className="space-y-8">
                        
                        {/* Basic Info */}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-5 pb-2 border-b uppercase tracking-wider" style={{ borderColor: 'var(--border-subtle)' }}>Basic Information</h2>
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Product Name *</label>
                                    <input type="text" name="name" required onChange={handleChange} className="input-dark" placeholder="e.g. Hero Sprint Pro" />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Description *</label>
                                    <textarea name="description" rows="4" required onChange={handleChange} className="textarea-dark" placeholder="Detailed product description..."></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Pricing & Inventory */}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-5 pb-2 border-b uppercase tracking-wider" style={{ borderColor: 'var(--border-subtle)' }}>Pricing & Inventory</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Price (₹) *</label>
                                    <input type="number" name="price" required onChange={handleChange} className="input-dark" placeholder="0.00" min="0" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Stock Quantity *</label>
                                    <input type="number" name="stockQuantity" required onChange={handleChange} className="input-dark" placeholder="0" min="0" />
                                </div>
                            </div>
                        </div>

                        {/* Classification */}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-5 pb-2 border-b uppercase tracking-wider" style={{ borderColor: 'var(--border-subtle)' }}>Classification</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Category *</label>
                                    <div className="relative">
                                        <select name="category" required onChange={handleChange} className="select-dark">
                                            <option value="">Select Category</option>
                                            <option value="MTB">MTB</option>
                                            <option value="Road">Road</option>
                                            <option value="Hybrid">Hybrid</option>
                                            <option value="Electric">Electric</option>
                                            <option value="Kids">Kids</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Brand *</label>
                                    <input type="text" name="brand" required onChange={handleChange} className="input-dark" placeholder="e.g. Hero, Trek, Firefox" />
                                </div>
                            </div>
                        </div>

                        {/* Image */}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-5 pb-2 border-b uppercase tracking-wider" style={{ borderColor: 'var(--border-subtle)' }}>Product Image *</h2>
                            
                            <div className="flex gap-4 mb-6">
                                <button 
                                    type="button" 
                                    onClick={() => setImageType('URL')} 
                                    className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors border ${imageType === 'URL' ? 'bg-orange-500/10 text-orange-500 border-orange-500/30' : 'bg-[rgba(255,255,255,0.02)] text-gray-900/50 border-[var(--border-subtle)] hover:bg-[rgba(255,255,255,0.05)]'}`}
                                >
                                    <LinkIcon className="w-4 h-4" /> Image URL
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setImageType('FILE')} 
                                    className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors border ${imageType === 'FILE' ? 'bg-orange-500/10 text-orange-500 border-orange-500/30' : 'bg-[rgba(255,255,255,0.02)] text-gray-900/50 border-[var(--border-subtle)] hover:bg-[rgba(255,255,255,0.05)]'}`}
                                >
                                    <ImageIcon className="w-4 h-4" /> Upload File
                                </button>
                            </div>

                            <div className="p-6 rounded-xl border border-dashed" style={{ borderColor: 'var(--border-card)', background: 'rgba(255,255,255,0.01)' }}>
                                {imageType === 'URL' ? (
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Enter Media URLs (comma separated)</label>
                                        <input type="text" name="mediaUrlsInput" required value={mediaUrlsInput} onChange={e => setMediaUrlsInput(e.target.value)} placeholder="https://example.com/image.jpg, https://example.com/video.mp4" className="input-dark" />
                                        {mediaUrlsInput && (
                                            <div className="mt-4 flex flex-wrap gap-4">
                                                {mediaUrlsInput.split(',').filter(Boolean).map((url, idx) => (
                                                    <div key={idx} className="w-24 h-24 rounded-lg border flex items-center justify-center p-2 bg-white" style={{ borderColor: 'var(--border-subtle)' }}>
                                                        {url.trim().match(/\.(mp4|webm|ogg)$/i) ? (
                                                            <video src={url.trim()} className="max-w-full max-h-full object-contain" />
                                                        ) : (
                                                            <img src={url.trim()} alt="Preview" className="max-w-full max-h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Select Media Files (Images/Videos)</label>
                                        <input type="file" multiple accept="image/*,video/*" required onChange={handleFileChange} className="w-full text-sm text-[var(--text-muted)] file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-500/10 file:text-orange-500 hover:file:bg-orange-500/20 cursor-pointer" />
                                        {files.length > 0 && (
                                            <p className="mt-2 text-xs text-orange-400">{files.length} file(s) selected.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-6 border-t" style={{ borderColor: 'var(--border-card)' }}>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="btn-primary w-full py-4 text-lg justify-center disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Creating Product...</>
                                ) : (
                                    <><PlusCircle className="w-5 h-5 mr-2" /> Create Product</>
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>

            {/* Footer */}
            <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid rgba(255,255,255,0.04)' }} className="mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                                <Bike className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-['Outfit'] font-black text-base gradient-text">HINDUSTAN CYCLE STORE (ADMIN)</span>
                        </div>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            © {new Date().getFullYear()} Hindustan Cycle Store. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default AddProduct;
