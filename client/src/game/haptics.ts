/**
 * Lightweight Web / Android WebView Haptic Feedback Helper
 */
class HapticManager {
  public enabled: boolean = true;

  private vibrate(pattern: number | number[]): void {
    if (!this.enabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore unsupported WebView contexts
      }
    }
  }

  public roll(): void {
    this.vibrate(14);
  }

  public six(): void {
    this.vibrate([18, 40, 32]);
  }

  public capture(): void {
    this.vibrate([45, 30, 55]);
  }

  public home(): void {
    this.vibrate([22, 30, 22, 30, 45]);
  }

  public win(): void {
    this.vibrate([60, 40, 60, 40, 120]);
  }
}

export const haptics = new HapticManager();
