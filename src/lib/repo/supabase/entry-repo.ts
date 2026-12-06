import { Entry } from '@/types';
import { IEntryRepo } from '../types';
import { getSupabase } from '@/lib/supabase/client';

const TABLE = 'jledger_entries';

export class SupabaseEntryRepo implements IEntryRepo {
  async getAll(): Promise<Entry[]> {
    const supabase = getSupabase();
    const PAGE_SIZE = 1000;

    const allEntries: Entry[] = [];
    let from = 0;

    while (true) {
      const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false })
        .order('id', { ascending: true })
        .range(from, from + PAGE_SIZE - 1);

      if (error) {
        throw new Error(`Failed to fetch entries: ${error.message}`);
      }

      const page = (data || []).map(this.normalizeEntry);
      allEntries.push(...page);

      if (page.length < PAGE_SIZE) {
        break;
      }

      from += PAGE_SIZE;
    }

    return allEntries;
  }

  async getByAccountId(accountId: string): Promise<Entry[]> {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('account_id', accountId)
      .order('date', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) {
      throw new Error(`Failed to fetch entries for account '${accountId}': ${error.message}`);
    }
    return (data || []).map(this.normalizeEntry);
  }

  async getByTransactionId(transactionId: string): Promise<Entry[]> {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('transaction_id', transactionId);
    if (error) {
      throw new Error(`Failed to fetch entries for transaction '${transactionId}': ${error.message}`);
    }
    return (data || []).map(this.normalizeEntry);
  }

  private normalizeEntry(raw: any): Entry {
    return {
      ...raw,
      debit: Number(raw.debit) || 0,
      credit: Number(raw.credit) || 0,
    };
  }
}
