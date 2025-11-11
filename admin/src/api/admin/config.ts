const base = '/admin/config'
enum API {
  list = `${base}/list`,
  updateStatusConfig = `${base}/updatesubconfig`,
  addsubconfig = `${base}/addsubconfig`,
  updatestatussubconfig = `${base}/updatestatussubconfig`
}
export default API
