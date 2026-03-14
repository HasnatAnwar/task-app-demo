import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'
import api from '../utils/api'



// use team a function 
export function useTeams() {

  // basic data and loading variable it will use in the pages
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(false)

  // to get the teams data
  const fetchTeams = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/teams/')
      setTeams(data)
    } catch (err) {
      toast.error('Failed to load teams')
    } finally {
      setLoading(false)
    }
  }, [])

  // to create the team
  const createTeam = useCallback(async (payload) => {
    const { data } = await api.post('/teams/', payload)
    setTeams((prev) => [...prev, data])
    toast.success('Team created!')
    return data
  }, [])

  // to update the team
  const updateTeam = useCallback(async (id, payload) => {
    const { data } = await api.put(`/teams/${id}/`, payload)
    setTeams((prev) => prev.map((t) => (t.id === id ? data : t)))
    toast.success('Team updated!')
    return data
  }, [])

  // to delete the team
  const deleteTeam = useCallback(async (id) => {
    await api.delete(`/teams/${id}/`)
    setTeams((prev) => prev.filter((t) => t.id !== id))
    toast.success('Team deleted')
  }, [])

  return { teams, loading, fetchTeams, createTeam, updateTeam, deleteTeam }
}



// usemembere to deal with member apis
export function useMembers() {
  // basic varials, 
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(false)

  // get the membersa data
  const fetchMembers = useCallback(async (teamId) => {
    setLoading(true)
    try {
      const params = teamId ? { team: teamId } : {}
      const { data } = await api.get(`/teams/${teamId}/members/`, { params })
      console.log(`/teams/${teamId}/members/`, { params })
      setMembers(data)
    } catch {
      toast.error('Failed to load members')
    } finally {
      setLoading(false)
    }
  }, [])



  // to add the members entruy
  const addMember = useCallback(async (teamId, payload) => {
    const { data } = await api.post(`/teams/${teamId}/members/`, payload)

    setMembers((prev) => [...prev, data])
    toast.success("Member added!")

    return data
  }, [])



    // to remove the membere
  const removeMember = useCallback(async (teamId, memberId) => {
    await api.delete(`/teams/${teamId}/members/${memberId}/`)

    setMembers((prev) => prev.filter((m) => m.id !== memberId))
    toast.success("Member removed")
  }, [])

  return { members, loading, fetchMembers, addMember, removeMember }
}


// to deal with the tasks 
export function useTasks() {

  // basic variables
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)

  // get the data
  const fetchTasks = useCallback(async (filters = {}) => {
    setLoading(true)
    try {
      const { data } = await api.get('/tasks/', { params: filters })
      setTasks(data)
    } catch {
      toast.error('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [])

  // create the task 
  const createTask = useCallback(async (payload) => {
    const { data } = await api.post('/tasks/', payload)
    setTasks((prev) => [data, ...prev])
    toast.success('Task created!')
    return data
  }, [])

  // update the task
  const updateTask = useCallback(async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}/`, payload)
    setTasks((prev) => prev.map((t) => (t.id === id ? data : t)))
    toast.success('Task updated!')
    return data
  }, [])

  // delete the task 
  const deleteTask = useCallback(async (id) => {
    await api.delete(`/tasks/${id}/`)
    setTasks((prev) => prev.filter((t) => t.id !== id))
    toast.success('Task deleted')
  }, [])

  return { tasks, loading, fetchTasks, createTask, updateTask, deleteTask }
}
