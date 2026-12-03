/**
 * 解析自定义 301/302 重定向规则。
 *
 * 环境变量 REDIRECTS 支持两种 JSON 写法：
 *   1) 数组：[{"source":"/old","destination":"/new","permanent":true}]
 *   2) 对象：{"/old":"/new"}，默认永久重定向（301）
 *
 * 规则在 next.config.js 的 redirects() 中生效，因此修改后需要重新构建。
 * 非法条目会被忽略并打印告警，避免一个配置错误导致整站构建失败。
 */

const ALLOWED_STATUS = [301, 302, 307, 308]

/**
 * 校验并规范化单条规则；非法时返回 null
 * @param {*} entry
 * @returns {{source: string, destination: string, permanent: boolean}|null}
 */
function normalizeRule(entry) {
  if (!entry || typeof entry !== 'object') return null
  const { source, destination } = entry
  if (typeof source !== 'string' || typeof destination !== 'string') return null
  if (!source.startsWith('/')) return null

  // 只允许站内路径或 https 绝对地址，避免开放重定向
  const isInternal =
    destination.startsWith('/') && !destination.startsWith('//')
  const isHttps = /^https:\/\/[^/]/i.test(destination)
  if (!isInternal && !isHttps) return null

  const status = Number(entry.status ?? entry.statusCode)
  let permanent = entry.permanent !== false
  if (ALLOWED_STATUS.includes(status)) {
    permanent = status === 301 || status === 308
  }

  return { source, destination, permanent }
}

/**
 * @param {string|undefined} value 环境变量 REDIRECTS 的原始值
 * @returns {Array<{source: string, destination: string, permanent: boolean}>}
 */
function parseRedirectRules(value) {
  if (typeof value !== 'string' || !value.trim()) return []

  let parsed
  try {
    parsed = JSON.parse(value)
  } catch (error) {
    console.warn('[redirects] REDIRECTS 不是合法 JSON，已忽略：', error.message)
    return []
  }

  const entries = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object'
      ? Object.entries(parsed).map(([source, destination]) => ({
          source,
          destination
        }))
      : []

  const rules = []
  for (const entry of entries) {
    const rule = normalizeRule(entry)
    if (rule) {
      rules.push(rule)
    } else {
      console.warn(
        '[redirects] 已忽略无效的重定向条目：',
        JSON.stringify(entry)
      )
    }
  }
  return rules
}

module.exports = { parseRedirectRules }
