import { describe, it, expect } from 'vitest';
import { quoteSchema } from '@/lib/quote';
const valid = { name:'Client Test', email:'client@example.com', phone:'+221 77 000 00 00', service:'transport-national', origin:'Dakar', destination:'Thiès', goods:'Documents', consent:true };
describe('Quote requirements', () => {
 it('accepts complete required fields without optional company or dimensions', () => { expect(quoteSchema.safeParse(valid).success).toBe(true); });
 it.each(['name','email','phone','service','origin','destination','goods'])('requires %s', field => { expect(quoteSchema.safeParse({...valid,[field]:''}).success).toBe(false); });
 it('requires personal data consent', () => { expect(quoteSchema.safeParse({...valid,consent:false}).success).toBe(false); });
 it('rejects invalid email', () => { expect(quoteSchema.safeParse({...valid,email:'not-email'}).success).toBe(false); });
});
