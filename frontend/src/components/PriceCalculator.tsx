import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, TrendingUp } from 'lucide-react';
import { useGetProfitMarginOptions, useGetIvaOptions } from '../hooks/useQueries';

export function PriceCalculator() {
  const [purchaseCost, setPurchaseCost] = useState<string>('');
  const [profitMargin, setProfitMargin] = useState<string>('');
  const [ivaRate, setIvaRate] = useState<string>('');
  
  const { data: profitMarginOptions = [], isLoading: loadingProfitMargins } = useGetProfitMarginOptions();
  const { data: ivaOptions = [], isLoading: loadingIva } = useGetIvaOptions();

  // Calculate results - convert comma to period for calculations
  const normalizedPurchaseCost = purchaseCost.replace(',', '.');
  const purchaseCostNum = parseFloat(normalizedPurchaseCost) || 0;
  const profitMarginNum = parseFloat(profitMargin) || 0;
  const ivaRateNum = parseFloat(ivaRate) || 0;

  const salePrice = purchaseCostNum + (purchaseCostNum * profitMarginNum / 100) + (purchaseCostNum * ivaRateNum / 100);
  const itemCost = purchaseCostNum + (purchaseCostNum * ivaRateNum / 100);

  const handlePurchaseCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow empty string, numbers, and decimal points (both . and ,)
    // Only allow one decimal separator in the string
    if (value === '' || /^\d*[.,]?\d*$/.test(value)) {
      // Prevent multiple decimal separators
      const decimalCount = (value.match(/[.,]/g) || []).length;
      if (decimalCount <= 1) {
        setPurchaseCost(value);
      }
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <Card className="w-full max-w-2xl shadow-lg border-border/50 bg-card/95 backdrop-blur-sm">
      <CardHeader className="text-center space-y-2">
        <div className="flex justify-center">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <Calculator className="h-8 w-8" />
          </div>
        </div>
        <CardTitle className="text-3xl font-bold">Sale Price Calculator</CardTitle>
        <CardDescription className="text-lg">
          Calculate sale prices and item costs with profit margins and IVA
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-8">
        {/* Input Controls */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          <div className="space-y-3">
            <Label htmlFor="profit-margin" className="text-sm sm:text-base font-medium">
              Store Profit Margin
            </Label>
            <Select value={profitMargin} onValueChange={setProfitMargin} disabled={loadingProfitMargins}>
              <SelectTrigger 
                id="profit-margin"
                className="h-10 sm:h-12 text-sm sm:text-base transition-all duration-200 hover:border-primary/50 focus:border-primary"
              >
                <SelectValue placeholder="Select profit margin" />
              </SelectTrigger>
              <SelectContent>
                {profitMarginOptions.map(([value, label]) => (
                  <SelectItem key={value} value={value} className="text-sm sm:text-base">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label htmlFor="iva-rate" className="text-sm sm:text-base font-medium">
              IVA Rate
            </Label>
            <Select value={ivaRate} onValueChange={setIvaRate} disabled={loadingIva}>
              <SelectTrigger 
                id="iva-rate"
                className="h-10 sm:h-12 text-sm sm:text-base transition-all duration-200 hover:border-primary/50 focus:border-primary"
              >
                <SelectValue placeholder="Select IVA rate" />
              </SelectTrigger>
              <SelectContent>
                {ivaOptions.map(([value, label]) => (
                  <SelectItem key={value} value={value} className="text-sm sm:text-base">
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="purchase-cost" className="text-base font-medium">
            Purchase Cost
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-base">
              €
            </span>
            <Input
              id="purchase-cost"
              type="text"
              inputMode="decimal"
              value={purchaseCost}
              onChange={handlePurchaseCostChange}
              placeholder="0.00"
              className="h-12 pl-8 text-base transition-all duration-200 hover:border-primary/50 focus:border-primary [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              style={{
                MozAppearance: 'textfield'
              }}
            />
          </div>
        </div>

        {/* Results */}
        {purchaseCostNum > 0 && profitMargin && ivaRate && (
          <div className="space-y-6 pt-6 border-t border-border/50">
            <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Calculated Results
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 p-6 rounded-lg bg-primary/5 border border-primary/20">
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Sale Price
                </div>
                <div className="text-3xl font-bold text-primary">
                  {formatCurrency(salePrice)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Purchase Cost + Profit Margin + IVA
                </div>
              </div>

              <div className="space-y-2 p-6 rounded-lg bg-accent/5 border border-accent/20">
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Item Cost
                </div>
                <div className="text-3xl font-bold text-primary">
                  {formatCurrency(itemCost)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Purchase Cost + IVA
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-3 p-4 rounded-lg bg-muted/30 border border-muted">
              <div className="text-sm font-medium text-foreground">Calculation Breakdown:</div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Purchase Cost:</span>
                  <span>{formatCurrency(purchaseCostNum)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Profit Margin ({profitMargin}%):</span>
                  <span>{formatCurrency(purchaseCostNum * profitMarginNum / 100)}</span>
                </div>
                <div className="flex justify-between">
                  <span>IVA ({ivaRate}%):</span>
                  <span>{formatCurrency(purchaseCostNum * ivaRateNum / 100)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
