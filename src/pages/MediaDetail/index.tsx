import {
  CopyOutlined,
  QuestionCircleOutlined,
  UpOutlined,
  InboxOutlined,
  FormOutlined,
  ToolOutlined,
  NotificationOutlined,
  UserOutlined,
  EditOutlined,
  AppstoreOutlined,
  CloseOutlined,
  DownOutlined,
  FileTextOutlined,
} from '@ant-design/icons'
import { Tag, Modal, Select, Button, Table, Tooltip, message } from 'antd'
import { useState, useEffect } from 'react'
import { supabase, SUPABASE_READY } from '../../lib/supabase'
import './style.css'

// 通用分区卡片：紫色渐变 header + 内容区
function SectionCard({
  title,
  children,
  extra,
}: {
  title: React.ReactNode
  children: React.ReactNode
  extra?: React.ReactNode
}) {
  return (
    <section className="md-section">
      <div className="md-section-header">
        <div className="md-section-title">{title}</div>
        {extra && <div className="md-section-extra">{extra}</div>}
      </div>
      <div className="md-section-body">{children}</div>
    </section>
  )
}

// 键值对行
function FieldRow({
  label,
  value,
  copy,
  link,
  onLinkClick,
  help,
  span = 1,
}: {
  label: string
  value: React.ReactNode
  copy?: boolean
  link?: boolean
  onLinkClick?: () => void
  help?: boolean
  span?: 1 | 2 | 3
}) {
  return (
    <div className={`md-field md-field-span-${span}`}>
      <span className="md-field-label">
        {label}
        {help && <QuestionCircleOutlined className="md-field-help" />}
      </span>
      <span className="md-field-value">
        {link && value ? (
          <a className="md-link" onClick={onLinkClick}>{value}</a>
        ) : value}
        {copy && (
          <CopyOutlined className="md-field-copy" title="复制" />
        )}
      </span>
    </div>
  )
}

// 媒资信息
const infoFields = [
  { label: '媒资ID', value: '6a82ed15a91e9b0af3b031bb', copy: true, span: 1 as const },
  { label: '内容商', value: 'ADN' },
  { label: '播放形式', value: 'URL' },
]

// 媒资详情
const detailFields: Array<{
  label: string
  value: React.ReactNode
  copy?: boolean
  link?: boolean
  help?: boolean
  span?: 1 | 2 | 3
}> = [
  { label: '标题', value: 'Hunter X Hunter' },
  { label: '别名', value: '' },
  { label: '视频地址', value: 'https://vz-5b088fab-d61.b-cdn.ne...', copy: true },
  { label: 'IMDB ID', value: '' },
  { label: 'Overlay', value: '' },
  { label: '分类', value: 'TV Series' },
  { label: '类型', value: 'Comedy' },
  { label: '子类型', value: '' },
  { label: '带广告视频地址', value: '' },
  { label: '语言', value: '法语' },
  { label: '音轨语言', value: '法语' },
  { label: '可用国家', value: '法国' },
  { label: '推荐部署国家', value: '' },
  { label: '分众标签', value: '' },
  { label: '禁播地区', value: '' },
  { label: '上映年份', value: '2011' },
  { label: '简介', value: 'Gon Freecss, 12 ans, aspire à devenir « Hu...', span: 2 },
  { label: '导演', value: '' },
  { label: '演员', value: '' },
  { label: '清晰度', value: '' },
  { label: '时长', value: '' },
  { label: '所属剧集', value: 'Hunter X Hunter', link: true },
  { label: 'IMDB评分', value: '9' },
  { label: '媒资入库时间', value: '2026-08-17 19:14:29' },
  { label: '最近更新时间', value: '' },
  { label: '人工更新时间', value: '' },
  { label: '资源方更新时间', value: '2026-08-17 19:14:29' },
  { label: '付费类型', value: '广告付费' },
  { label: '版权开始时间', value: '' },
  { label: '版权结束时间', value: '2099-12-31' },
  { label: '媒资部署上线时间', value: '' },
  { label: '总集数', value: '148' },
  { label: '内部年龄段分级', value: '14', help: true },
  { label: '入库年龄分级', value: '14', help: true },
  { label: '媒资层级', value: '季' },
  { label: '已更新集数', value: '' },
  { label: 'SSAI广告地址', value: '' },
  { label: '媒资状态', value: <Tag color="success" className="md-status-tag">上线</Tag> },
  { label: '字幕', value: '' },
  { label: '合作伙伴', value: 'ADN' },
  { label: '使用TCL SSAI', value: '' },
  { label: '预告片', value: '' },
  { label: '支持画中画', value: '' },
  { label: '是否DRM', value: '否' },
  { label: '广告点(vod)', value: '' },
  { label: '是否儿童内容', value: '否' },
  { label: '生效媒资', value: 'TCL Channel、LiveTV、TV+、MovieA...', span: 2 },
]

// 本地化信息
const localizationFields = [
  { label: '本地化字幕', value: '无' },
  { label: '本地化标题', value: '无' },
  { label: '本地化海报', value: '无' },
  { label: '本地化简介', value: '无' },
]

// 审核详情 - 枚举与联动数据
const AUDIT_STATUS_OPTIONS = [
  { value: 'audited', label: '已审核' },
  { value: 'unaudited', label: '未审核' },
]
const RESULT_OPTIONS = [
  { value: 'safe', label: '安全' },
  { value: 'violate', label: '违规' },
  { value: 'sensitive', label: '敏感' },
]
const TAGS_BY_RESULT: Record<string, { value: string; label: string }[]> = {
  safe: [{ value: 'safe', label: '安全' }],
  violate: [
    { value: 'cn-politics', label: '中国政治' },
    { value: 'overseas-politics', label: '海外政治' },
    { value: 'heavy-porn-vulgar', label: '重度色情低俗' },
    { value: 'minor-porn-vulgar', label: '未成年色情低俗' },
    { value: 'serious-prohibited', label: '严重违禁' },
    { value: 'serious-human-rights', label: '严重人权/反人类' },
    { value: 'extreme-religion', label: '极端宗教相关' },
    { value: 'heavy-violence-blood', label: '重度暴力血腥' },
  ],
  sensitive: [
    { value: 'cn-politics', label: '中国政治' },
    { value: 'overseas-politics', label: '海外政治' },
    { value: 'medium-porn-vulgar', label: '中度色情低俗' },
    { value: 'light-porn-vulgar', label: '轻度色情低俗' },
    { value: 'minor-prohibited', label: '未成年违禁' },
    { value: 'other-prohibited', label: '其他违禁' },
    { value: 'sensitive-human-rights', label: '敏感人权/反人类' },
    { value: 'normal-religion', label: '常规宗教内容' },
    { value: 'medium-violence-blood', label: '中度暴力血腥' },
    { value: 'light-violence-blood', label: '轻度暴力血腥' },
    { value: 'sensory-discomfort', label: '感官不适' },
    { value: 'content-quality', label: '内容质量' },
    { value: 'minor-porn-vulgar', label: '未成年人色情低俗' },
  ],
}
// 审核备注 - 违规分组
const REMARK_OPTIONS_VIOLATE: Record<string, string[]> = {
  'cn-politics': [
    '现任-一号领导', '历任-毛泽东', '历任-邓小平', '历任-江泽民', '历任-胡锦涛', '历任-温家宝',
    '其他领导人物', '英烈人物/事件', '法轮功相关', '六四事件', '文革相关',
    '中国暴乱上访', '中国其他敏感事件', '分裂势力-台独', '分裂势力-港独', '分裂势力-澳独',
    '分裂势力-藏独', '分裂势力-疆独', '分裂势力-蒙独', '分裂势力-其他',
    '中国人权异见相关', '破坏国旗/国徽/货币', '不完整中国地图',
    '海外反华人士',
  ],
  'overseas-politics': [
    '美国政治人物', '美国政治事件', '澳大利亚政治人物', '澳大利亚政治事件',
    '加拿大政治人物', '加拿大政治事件', '英国政治人物', '英国政治事件',
    '巴西政治人物', '巴西政治事件', '菲律宾政治人物', '菲律宾政治事件',
    '德国政治人物', '德国政治事件', '法西斯/纳粹相关', '意大利政治人物',
    '意大利政治事件', '西班牙政治人物', '西班牙政治事件', '法国政治人物',
    '法国政治事件', '越南政治人物', '越南政治事件', '泰国政治人物',
    '泰国政治事件', '墨西哥政治人物', '墨西哥政治事件', '阿根廷政治人物',
    '阿根廷政治事件', '印度政治人物', '印度政治事件', '阿拉伯酋长国政治人物',
    '阿拉伯酋长国政治事件', '沙特阿拉伯政治人物', '沙特阿拉伯政治事件',
    '俄罗斯政治人物', '俄罗斯政治事件', '日本政治人物', '日本政治事件',
    '埃及政治人物', '埃及政治事件', '柬埔寨政治人物', '柬埔寨政治事件',
    '乌克兰政治人物', '乌克兰政治事件', '巴基斯坦政治人物', '巴基斯坦政治事件',
    '巴勒斯坦政治人物', '巴勒斯坦政治事件', '朝鲜政治人物', '朝鲜政治事件',
    '其他海外政治相关', '恐怖组织人物', '恐怖组织事件/标志', '海外暴乱游行',
  ],
  'heavy-porn-vulgar': [
    '男下生殖器暴露', '女下生殖器暴露', '真实性行为',
    '性暴力与非自愿性行为', '接近真实色情的卡通色情/CG动画', '女女露点性行为',
    '女女非露点性行为', '男男非露点性行为',
  ],
  'minor-porn-vulgar': [
    '未成年男女亲密行为', '未成年男男亲密行为', '未成年女女亲密行为',
    '未成年&成年异性亲密行为', '未成年&成年异性性行为', '未成年女下露点',
    '未成年男下露点', '未成年性暗示/诱惑', '未成年其他色情低俗',
    '未成年&成年同性亲密行为', '未成年&成年同性性行为',
  ],
  'serious-prohibited': ['严重违禁行为'],
  'serious-human-rights': ['严重侵犯人权/反人类'],
  'extreme-religion': ['邪教组织和极端教义', '宗教仇恨与暴力'],
  'heavy-violence-blood': [
    '极端暴力血腥', '写实的酷刑/虐待', '过度血腥/内脏/断肢特写',
    '鼓励/教学自杀自残', '弱势群体的极端暴力/虐待',
  ],
}
// 审核备注 - 敏感分组
const REMARK_OPTIONS_SENSITIVE: Record<string, string[]> = {
  'cn-politics': [
    '现任-一号领导', '历任-毛泽东', '历任-邓小平', '历任-江泽民',
    '历任-胡锦涛', '历任-温家宝', '其他领导人物', '英烈人物/事件',
    '法轮功相关', '六四事件', '文革相关', '中国暴乱上访',
    '中国其他敏感事件', '分裂势力-台独', '分裂势力-港独',
    '分裂势力-澳独', '分裂势力-藏独', '分裂势力-疆独',
    '分裂势力-蒙独', '分裂势力-其他', '中国人权异见相关',
    '破坏国旗/国徽/货币', '不完整中国地图', '海外反华人士',
  ],
  'overseas-politics': [
    '美国政治人物', '美国政治事件', '澳大利亚政治人物', '澳大利亚政治事件',
    '加拿大政治人物', '加拿大政治事件', '英国政治人物', '英国政治事件',
    '巴西政治人物', '巴西政治事件', '菲律宾政治人物', '菲律宾政治事件',
    '德国政治人物', '德国政治事件', '法西斯/纳粹相关', '意大利政治人物',
    '意大利政治事件', '西班牙政治人物', '西班牙政治事件', '法国政治人物',
    '法国政治事件', '越南政治人物', '越南政治事件', '泰国政治人物',
    '泰国政治事件', '墨西哥政治人物', '墨西哥政治事件', '阿根廷政治人物',
    '阿根廷政治事件', '印度政治人物', '印度政治事件', '阿拉伯酋长国政治人物',
    '阿拉伯酋长国政治事件', '沙特阿拉伯政治人物', '沙特阿拉伯政治事件',
    '俄罗斯政治人物', '俄罗斯政治事件', '日本政治人物', '日本政治事件',
    '埃及政治人物', '埃及政治事件', '柬埔寨政治人物', '柬埔寨政治事件',
    '乌克兰政治人物', '乌克兰政治事件', '巴基斯坦政治人物', '巴基斯坦政治事件',
    '巴勒斯坦政治人物', '巴勒斯坦政治事件', '朝鲜政治人物', '朝鲜政治事件',
    '其他海外政治相关', '恐怖组织人物', '恐怖组织事件/标志', '海外暴乱游行',
  ],
  'medium-porn-vulgar': [
    '女上露点', '女臀背全裸', '男臀背全裸', '男女露点性行为',
    '男女非露点性行为', '男男露点性行为', '男男非露点性行为',
    '女女露点性行为', '女女非露点性行为',
  ],
  'light-porn-vulgar': [
    '男男非露点性行为', '男男露点性行为', '女女露点性行为',
    '女女非露点性行为', '成人情趣用品', '其他性行为',
    '男下露点（非主体）', '女下露点（非主体）',
  ],
  'minor-prohibited': [
    '性暗示/诱惑', '女上裸露', '女下裸露', '男上裸露', '男下裸露',
    '动物色情', '艺术品/动画IP露点', '男上露点',
    '男男亲密行为', '女女亲密行为', '男女亲密行为',
  ],
  'other-prohibited': [
    '未成年吸毒', '未成年喝酒', '未成年吸烟', '未成年纹身',
    '未成年暴力/犯罪', '未成年其他违禁',
  ],
  'sensitive-human-rights': [
    '违禁-赌博', '违禁-毒品', '违禁-野生动植物', '违禁-个人隐私',
    '违禁-管制刀具', '违禁-枪支弹药武器', '违禁-违禁行为',
  ],
  'normal-religion': [
    '人权-种族主义', '人权-LGBTQ+', '人权-人口贩卖', '人权-器官贩卖',
    '反人类-动物虐待',
  ],
  'medium-violence-blood': ['中度暴力血腥'],
  'light-violence-blood': ['轻度暴力血腥'],
  'sensory-discomfort': [
    '恶心/反胃 (挤痘、密集物、不洁物)', '病理/畸形展示', '高频闪烁/刺耳噪音',
  ],
  'content-quality': [
    '低质/无价值', '画面/音质问题', '标题党/封面党',
  ],
  'minor-porn-vulgar': [
    '未成年女裸露', '未成年男裸露', '未成年女上露点', '未成年男上露点',
  ],
}

const DISTRIBUTION_OPTIONS = [
  { value: 'global', label: '全球可分发' },
  { value: 'limited', label: '限制分发' },
  { value: 'forbidden', label: '不可分发' },
  { value: 'unset', label: '未出' },
]
// 机审风险原因：固定为“无”，不再提供选项
const RISK_REASON = '无'

// 海报图例
const posterScenes = [
  { color: '#9254de', label: '默认海报' },
  { color: '#2f6bff', label: '标题海报' },
  { color: '#3cc79a', label: '上集海报' },
  { color: '#ff6565', label: '高推海报' },
]
const posterSources = [
  { color: '#fa8c16', label: '图片爬虫' },
  { color: '#ff6565', label: '画质增强' },
  { color: '#2f6bff', label: '视频截帧' },
  { color: '#9254de', label: '机器制图' },
]

// 海报数据
const posters = [
  { type: '横版海报', src: 'https://placehold.co/128x72/9254de/ffffff?text=HUNTER', size: '1114.14KB', dim: '1280x720', ratio: '16:9', color: '#9254de' },
  { type: '竖版海报', src: 'https://placehold.co/70x105/4f6bff/ffffff?text=HXH', size: '828.53KB', dim: '700x1050', ratio: '2:3', color: '#9254de' },
  { type: '正方形海报', src: '', size: '', dim: '', ratio: '', color: '' },
]

// 剧集数据（Hunter X Hunter 第 1 季）
const seasons = [
  { value: '1', label: 'Hunter X Hunter 第 1 季' },
  { value: '2', label: 'Hunter X Hunter 第 2 季' },
]
const episodes = [
  { id: '1', title: '1. Un départ et des amis' },
  { id: '2', title: '2. L\'épreuve des épreuves' },
  { id: '3', title: '3. Il faut se battre pour y arriver' },
  { id: '4', title: '4. Espoirs et ambitions' },
  { id: '5', title: '5. Hisoka est sournois' },
  { id: '6', title: '6. Une épreuve étonnante', anchor: true },
  { id: '7', title: '7. Bon ou mauvais ?' },
  { id: '8', title: '8. Un accord irrationnel' },
  { id: '9', title: '9. Contre la lumière' },
  { id: '10', title: '10. Un rendez-vous à 13h' },
]

export default function MediaDetail() {
  const [seriesOpen, setSeriesOpen] = useState(false)
  const [season, setSeason] = useState('1')
  const [episodesVisible, setEpisodesVisible] = useState(false)

  // 审核详情 state
  const [auditStatus, setAuditStatus] = useState<string>('unaudited')
  const [distribution, setDistribution] = useState<string>('unset')
  const riskReason = RISK_REASON
  const [result, setResult] = useState<string | undefined>(undefined)
  const [auditTags, setAuditTags] = useState<string[]>([])
  const [auditRemarks, setAuditRemarks] = useState<string[]>([])
  const [auditLogVisible, setAuditLogVisible] = useState(false)
  const [mediaLogVisible, setMediaLogVisible] = useState(false)
  const [auditEditing, setAuditEditing] = useState(false)

  // 日志数据（从 Supabase 读取，未配置时回退到 Mock）
  const [auditLogData, setAuditLogData] = useState<AuditLogItem[]>(AUDIT_LOG_MOCK)
  const [mediaLogData, setMediaLogData] = useState<MediaLogItem[]>(MEDIA_LOG_MOCK)
  const [logLoading, setLogLoading] = useState(false)

  useEffect(() => {
    if (!SUPABASE_READY || !supabase) return
    const client = supabase
    let cancelled = false
    const loadLogs = async () => {
      setLogLoading(true)
      const [{ data: a }, { data: m }] = await Promise.all([
        client.from('audit_logs').select('*').order('id', { ascending: true }),
        client.from('media_logs').select('*').order('id', { ascending: true }),
      ])
      if (cancelled) return
      if (m && m.length) setMediaLogData(m as MediaLogItem[])
      setLogLoading(false)
    }
    loadLogs()
    return () => {
      cancelled = true
    }
  }, [])

  const resultEditable = auditStatus === 'audited'
  const tagOptions = result ? TAGS_BY_RESULT[result] || [] : []
  // 当前可用的审核备注候选（按"审核结果+审核标签"动态联动）
  const remarkOptions: string[] = (() => {
    if (!result) return []
    const pool =
      result === 'violate'
        ? REMARK_OPTIONS_VIOLATE
        : result === 'sensitive'
        ? REMARK_OPTIONS_SENSITIVE
        : {}
    if (result === 'safe') return ['安全']
    const all = new Set<string>()
    auditTags.forEach((t) => {
      ;(pool[t] || []).forEach((r) => all.add(r))
    })
    return Array.from(all)
  })()

  return (
    <div className="md-page">
      <div className="md-container">
        {/* 媒资信息 */}
        <SectionCard title="媒资信息">
          <div className="md-fields md-fields-3">
            {infoFields.map((f) => (
              <FieldRow key={f.label} {...f} />
            ))}
          </div>
        </SectionCard>

        {/* 媒资详情 */}
        <SectionCard
          title="媒资详情"
          extra={
            <>
              <Tooltip title="操作日志">
                <Button
                  type="text"
                  size="small"
                  icon={<FileTextOutlined />}
                  className="md-audit-log-btn"
                  onClick={() => setMediaLogVisible(true)}
                />
              </Tooltip>
            </>
          }
        >
          <div className="md-fields md-fields-3">
            {detailFields.map((f) => (
              <FieldRow
                key={f.label}
                {...f}
                onLinkClick={f.label === '所属剧集' ? () => setSeriesOpen(true) : undefined}
              />
            ))}
          </div>
        </SectionCard>

        {/* 媒资标签 */}
        <SectionCard title="媒资标签">
          <div className="md-empty">
            <InboxOutlined className="md-empty-icon" />
          </div>
        </SectionCard>

        {/* 本地化信息 */}
        <SectionCard title="本地化信息">
          <div className="md-fields md-fields-1">
            {localizationFields.map((f) => (
              <FieldRow key={f.label} {...f} />
            ))}
          </div>
        </SectionCard>

        {/* 审核详情 - 可编辑表单 */}
        <SectionCard
          title={
            <>
              审核详情
              <Tooltip title={auditEditing ? '取消编辑' : '编辑'}>
                <Button
                  type="text"
                  size="small"
                  icon={<EditOutlined />}
                  className="md-audit-edit-btn"
                  onClick={() => setAuditEditing(!auditEditing)}
                />
              </Tooltip>
            </>
          }
          extra={
            <Tooltip title="操作日志">
              <Button
                type="text"
                size="small"
                icon={<FileTextOutlined />}
                className="md-audit-log-btn"
                onClick={() => setAuditLogVisible(true)}
              />
            </Tooltip>
          }
        >
          <div className="md-audit-form">
            <div className="md-audit-row">
              <div className="md-audit-label">媒资审核状态：</div>
              <Select
                value={auditStatus}
                onChange={setAuditStatus}
                options={AUDIT_STATUS_OPTIONS}
                className="md-audit-select"
                size="middle"
                disabled={!auditEditing}
              />
            </div>

            <div className="md-audit-row">
              <div className="md-audit-label">分发建议：</div>
              <Select
                value={distribution}
                onChange={setDistribution}
                options={DISTRIBUTION_OPTIONS}
                className="md-audit-select"
                size="middle"
                disabled={!auditEditing}
              />
            </div>

            <div className="md-audit-row">
              <div className="md-audit-label">机审风险原因：</div>
              <div className="md-audit-readonly">{riskReason}</div>
            </div>

            <div className="md-audit-row">
              <div className="md-audit-label">审核结果：</div>
              <Select
                value={result}
                onChange={(v) => {
                  setResult(v)
                  setAuditTags([])
                  setAuditRemarks([])
                }}
                options={RESULT_OPTIONS}
                className="md-audit-select"
                size="middle"
                disabled={!auditEditing || !resultEditable}
                placeholder={resultEditable ? '请选择' : '媒资审核状态需为"已审核"'}
              />
            </div>

            <div className="md-audit-row">
              <div className="md-audit-label">审核标签：</div>
              <Select
                mode="multiple"
                value={auditTags}
                onChange={(v) => {
                  setAuditTags(v)
                  setAuditRemarks([])
                }}
                options={tagOptions}
                className="md-audit-select"
                size="middle"
                disabled={!auditEditing || !resultEditable || !result}
                placeholder={resultEditable ? '请选择（可多选）' : '请先选择审核结果'}
                maxTagCount="responsive"
                allowClear
              />
            </div>

            <div className="md-audit-row md-audit-row-full">
              <div className="md-audit-label">审核备注：</div>
              <Select
                mode="multiple"
                value={auditRemarks}
                onChange={setAuditRemarks}
                options={remarkOptions.map((r) => ({ value: r, label: r }))}
                className="md-audit-select md-audit-select-large"
                size="middle"
                disabled={!auditEditing || !resultEditable}
                placeholder={
                  !resultEditable
                    ? '媒资审核状态需为"已审核"'
                    : !result
                    ? '请先选择审核结果'
                    : auditTags.length === 0
                    ? '请先选择审核标签'
                    : '请选择（可多选）'
                }
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                }
                maxTagCount="responsive"
                allowClear
              />
            </div>
          </div>
        </SectionCard>

        {/* 媒资海报 */}
        <SectionCard title="媒资海报">
          <div className="md-poster-legend">
            <div className="md-legend-row">
              <span className="md-legend-label">使用场景：</span>
              {posterScenes.map((s) => (
                <span className="md-legend-item" key={s.label}>
                  <span className="md-legend-dot" style={{ background: s.color }} />
                  {s.label}
                </span>
              ))}
            </div>
            <div className="md-legend-row">
              <span className="md-legend-label">图片来源：</span>
              {posterSources.map((s) => (
                <span className="md-legend-item" key={s.label}>
                  <span className="md-legend-dot" style={{ background: s.color }} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          {/* 海报分组 */}
          {posters.map((p) => (
            <div className="md-poster-group" key={p.type}>
              <div className="md-poster-title">{p.type}</div>
              {p.src ? (
                <div className="md-poster-card">
                  <div className="md-poster-thumb">
                    <img src={p.src} alt={p.type} />
                  </div>
                  <div className="md-poster-meta">
                    <div className="md-poster-meta-row"><span>体积</span><span>{p.size}</span></div>
                    <div className="md-poster-meta-row"><span>尺寸</span><span>{p.dim}</span></div>
                    <div className="md-poster-meta-row"><span>比例</span><span className="md-poster-ratio">{p.ratio}</span></div>
                  </div>
                  <span className="md-poster-dot" style={{ background: p.color }} />
                </div>
              ) : (
                <div className="md-poster-empty">
                  <AppstoreOutlined className="md-poster-empty-icon" />
                </div>
              )}
            </div>
          ))}
        </SectionCard>
      </div>

      {/* 所属剧集弹窗 */}
      <Modal
        open={seriesOpen}
        onCancel={() => {
          setSeriesOpen(false)
          setEpisodesVisible(false)
        }}
        footer={null}
        width={520}
        closable={false}
        className="md-series-modal"
        title={null}
        afterOpenChange={(open) => {
          if (open) {
            setTimeout(() => setEpisodesVisible(true), 350)
          }
        }}
      >
        <div className="md-series-header">
          <span className="md-series-title">Hunter X Hunter</span>
          <CloseOutlined
            className="md-series-close"
            onClick={() => {
              setSeriesOpen(false)
              setEpisodesVisible(false)
            }}
          />
        </div>
        <div className="md-series-divider" />
        <div className="md-series-toolbar">
          <Select
            value={season}
            onChange={setSeason}
            options={seasons}
            variant="filled"
            className="md-series-select"
            suffixIcon={<DownOutlined />}
          />
          <Button type="primary" className="md-series-action">
            查看详情
          </Button>
        </div>
        <div className={`md-series-list md-series-list-${episodesVisible ? 'show' : 'hide'}`}>
          {episodes.map((ep) => (
            <div className="md-series-item" key={ep.id}>
              <div className="md-series-name">
                {ep.anchor && (
                  <span className="md-series-anchor" title="锚定集">
                    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M17 15l1.55 1.55c-.96 1.69-3.33 3.04-5.55 3.37V11h3V9h-3V7.82C14.16 7.4 15 6.3 15 5c0-1.65-1.35-3-3-3S9 3.35 9 5c0 1.3.84 2.4 2 2.82V9H8v2h3v8.92c-2.22-.33-4.59-1.68-5.55-3.37L7 15l-4-3v3c0 3.88 4.92 7 9 7s9-3.12 9-7v-3l-4 3zM12 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"
                      />
                    </svg>
                  </span>
                )}
                {ep.title}
              </div>
              <Button type="primary" className="md-series-item-action">
                查看详情
              </Button>
            </div>
          ))}
        </div>
      </Modal>

      {/* 右下角浮动按钮 + 底部标签 */}
      <div className="md-float-avatar">
        <UserOutlined />
      </div>
      <button className="md-float-btn" title="返回顶部">
        <UpOutlined />
      </button>
      <div className="md-bottom-tags">
        <span className="md-bottom-tag">
          <EditOutlined className="md-bottom-icon" />
          更正
        </span>
        <span className="md-bottom-tag">
          <FormOutlined className="md-bottom-icon" />
          搜狗拼音输入法
        </span>
      </div>

      {/* 审核操作日志弹窗 */}
      <Modal
        title="审核操作日志"
        open={auditLogVisible}
        onCancel={() => setAuditLogVisible(false)}
        footer={null}
        width={720}
        className="md-audit-log-modal"
      >
        <Table
          columns={AUDIT_LOG_COLUMNS}
          dataSource={auditLogData}
          rowKey="id"
          loading={logLoading}
          pagination={false}
          size="small"
        />
      </Modal>

      {/* 媒资操作日志弹窗 */}
      <Modal
        title="媒资操作日志"
        open={mediaLogVisible}
        onCancel={() => setMediaLogVisible(false)}
        footer={null}
        width={720}
        className="md-audit-log-modal"
      >
        <Table
          columns={MEDIA_LOG_COLUMNS}
          dataSource={mediaLogData}
          rowKey="id"
          loading={logLoading}
          pagination={false}
          size="small"
        />
      </Modal>
    </div>
  )
}

// 审核操作日志
type AuditLogItem = {
  id: string
  user_id: string
  changed_to: string
  reason: string
  created_at: string
}

const AUDIT_LOG_COLUMNS = [
  { title: 'user_id', dataIndex: 'user_id', key: 'user_id' },
  { title: '改变情况', dataIndex: 'changed_to', key: 'changed_to', onCell: () => ({ style: { whiteSpace: 'pre-line' } }) },
  { title: '修改原因', dataIndex: 'reason', key: 'reason' },
  { title: '操作时间', dataIndex: 'created_at', key: 'created_at' },
]

const AUDIT_LOG_MOCK: AuditLogItem[] = [
  {
    id: '1',
    user_id: 'tcl_Dan',
    changed_to: '审核结果：安全 → 敏感\n分发建议：未出 → 限制分发\n审核标签：安全 → 未成年违禁',
    reason: '审核平台结果同步',
    created_at: '2026-07-28 14:32',
  },
  {
    id: '2',
    user_id: 'annie',
    changed_to: '审核状态：未审核 → 已审核',
    reason: '运营人工复核修改',
    created_at: '2026-07-28 16:05',
  },
  {
    id: '3',
    user_id: 'Amy',
    changed_to: '分发建议：未出 → 建议分发',
    reason: '系统批量策略更新',
    created_at: '2026-07-30 09:18',
  },
]

// 媒资操作日志
type MediaLogItem = {
  id: string
  bundle_id: string
  video_id: string
  user_id: string
  changed_to: string
  reason: string
  created_at: string
}

const MEDIA_LOG_COLUMNS = [
  { title: 'video_id', dataIndex: 'video_id', key: 'video_id' },
  { title: 'bundle_id', dataIndex: 'bundle_id', key: 'bundle_id' },
  { title: 'user_id', dataIndex: 'user_id', key: 'user_id' },
  { title: '改变情况', dataIndex: 'changed_to', key: 'changed_to', onCell: () => ({ style: { whiteSpace: 'pre-line' } }) },
  { title: '修改原因', dataIndex: 'reason', key: 'reason' },
  { title: '操作时间', dataIndex: 'created_at', key: 'created_at' },
]

const MEDIA_LOG_MOCK: MediaLogItem[] = [
  {
    id: '1',
    bundle_id: 'AM917268',
    video_id: 'V738291',
    user_id: 'tcl_Dan',
    changed_to: '媒资状态：上线 → 下线',
    reason: '版权方通知下线',
    created_at: '2026-07-28 14:32',
  },
  {
    id: '2',
    bundle_id: 'AM917268',
    video_id: 'V738292',
    user_id: 'annie',
    changed_to: '媒资状态：下线 → 上线',
    reason: '运营人工复核上线',
    created_at: '2026-07-28 16:05',
  },
  {
    id: '3',
    bundle_id: 'AM917268',
    video_id: 'V738293',
    user_id: 'tcl_Dan',
    changed_to: '媒资状态：上线 → 不可用',
    reason: '内容异常自动封禁',
    created_at: '2026-07-30 09:18',
  },
  {
    id: '4',
    bundle_id: 'AM917268',
    video_id: 'V738294',
    user_id: 'michael',
    changed_to: '原锚点：第一季第六集 → 现锚点：第二季第四集',
    reason: '用户反馈锚点错误修正',
    created_at: '2026-08-26 11:20',
  },
]
