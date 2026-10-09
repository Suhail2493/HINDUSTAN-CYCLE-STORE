import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const ComparisonContext = createContext();

export const ComparisonProvider = ({ children }) => {
    const [comparedProducts, setComparedProducts] = useState(() => {
        try {
            const saved = localStorage.getItem('hcs_compare_items');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [isCompareOpen, setIsCompareOpen] = useState(false);
    const { success, error, info } = useToast();

    useEffect(() => {
        try {
            localStorage.setItem('hcs_compare_items', JSON.stringify(comparedProducts));
        } catch (e) {
            console.error('Failed to save comparison to localStorage', e);
        }
    }, [comparedProducts]);

    const isInCompare = (productId) => {
        return comparedProducts.some(p => p.id === productId);
    };

    const toggleCompare = (product) => {
        if (!product) return;
        if (isInCompare(product.id)) {
            removeFromCompare(product.id);
        } else {
            if (comparedProducts.length >= 3) {
                error('You can compare a maximum of 3 cycles at a time.');
                return;
            }
            setComparedProducts(prev => [...prev, product]);
            success(`Added "${product.name}" to comparison matrix.`);
        }
    };

    const removeFromCompare = (productId) => {
        setComparedProducts(prev => {
            const updated = prev.filter(p => p.id !== productId);
            return updated;
        });
        info('Removed item from comparison.');
    };

    const clearCompare = () => {
        setComparedProducts([]);
        setIsCompareOpen(false);
    };

    return (
        <ComparisonContext.Provider value={{
            comparedProducts,
            isCompareOpen,
            setIsCompareOpen,
            isInCompare,
            toggleCompare,
            removeFromCompare,
            clearCompare
        }}>
            {children}
        </ComparisonContext.Provider>
    );
};

export const useComparison = () => {
    const context = useContext(ComparisonContext);
    if (!context) {
        throw new Error('useComparison must be used within a ComparisonProvider');
    }
    return context;
};
