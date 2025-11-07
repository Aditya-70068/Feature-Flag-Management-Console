/**
 * Simple diff utility for audit logs
 */
export function diff(oldObj, newObj) {
  const changes = [];
  
  function compare(path, oldVal, newVal) {
    if (oldVal === newVal) return;
    
    if (typeof oldVal !== typeof newVal) {
      changes.push(`${path}: ${oldVal} → ${newVal}`);
      return;
    }
    
    if (typeof oldVal === 'object' && oldVal !== null && newVal !== null) {
      const allKeys = new Set([...Object.keys(oldVal), ...Object.keys(newVal)]);
      for (const key of allKeys) {
        const newPath = path ? `${path}.${key}` : key;
        compare(newPath, oldVal[key], newVal[key]);
      }
    } else {
      changes.push(`${path}: ${oldVal} → ${newVal}`);
    }
  }
  
  compare('', oldObj, newObj);
  return changes.join('\n');
}

