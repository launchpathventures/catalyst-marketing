/**
 * CATALYST - Users Select
 *
 * Single or multi-select combobox for Supabase Auth users.
 */

"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxChip,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import { Stack, Text } from "@/components/core"
import { cn } from "@/lib/utils"

type UserOption = {
  id: string
  email: string
  name?: string | null
  label: string
}

type UsersSelectBaseProps = {
  placeholder?: string
  disabled?: boolean
  className?: string
}

type UsersSelectSingleProps = UsersSelectBaseProps & {
  multiple?: false
  value: string | null
  onValueChange: (nextValue: string | null) => void
}

type UsersSelectMultipleProps = UsersSelectBaseProps & {
  multiple: true
  value: string[]
  onValueChange: (nextValue: string[]) => void
}

type UsersSelectProps = UsersSelectSingleProps | UsersSelectMultipleProps

export function UsersSelect({
  multiple,
  value,
  onValueChange,
  placeholder = "Select users",
  disabled = false,
  className,
}: UsersSelectProps) {
  const anchor = useComboboxAnchor()
  const isMultiple = multiple === true

  const [options, setOptions] = React.useState<UserOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [inputValue, setInputValue] = React.useState("")

  React.useEffect(() => {
    let isMounted = true
    setLoading(true)
    setError(null)

    const controller = new AbortController()

    fetch("/api/users", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          const payload = await response.json().catch(() => ({}))
          const message = payload?.error ?? "Unable to load users."
          throw new Error(message)
        }
        return response.json()
      })
      .then((payload) => {
        if (!isMounted) return
        const nextOptions = (payload?.users ?? [])
          .filter((item: unknown) => item && typeof item === "object")
          .map((item: Record<string, unknown>) => {
            const email = String(item.email ?? "")
            const metadata = item.user_metadata
            const name =
              metadata && typeof metadata === "object"
                ? String((metadata as Record<string, unknown>).name ?? (metadata as Record<string, unknown>).full_name ?? "")
                : ""
            return {
              id: String(item.id),
              email,
              name: name || null,
              label: name ? `${email} (${name})` : email,
            }
          })
          .filter((item: { email: string }) => item.email.length > 0)

        setOptions(nextOptions)
      })
      .catch((err) => {
        if (!isMounted) return
        if (err instanceof DOMException && err.name === "AbortError") return
        setError(err instanceof Error ? err.message : "Unable to load users.")
      })
      .finally(() => {
        if (!isMounted) return
        setLoading(false)
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [])

  const selectedOptions = React.useMemo(
    () => options.filter((option) => Array.isArray(value) && value.includes(option.id)),
    [options, value]
  )
  const selectedOption = React.useMemo(
    () => options.find((option) => option.id === value),
    [options, value]
  )

  React.useEffect(() => {
    if (isMultiple) return
    setInputValue(selectedOption?.label ?? "")
  }, [isMultiple, selectedOption?.id])

  const handleValueChange = React.useCallback(
    (nextValue: UserOption[] | UserOption | null) => {
      if (isMultiple) {
        const nextIds = Array.isArray(nextValue) ? nextValue.map((item) => item.id) : []
        onValueChange(nextIds)
        return
      }
      const nextId = nextValue && !Array.isArray(nextValue) ? nextValue.id : null
      onValueChange(nextId)
    },
    [isMultiple, onValueChange]
  )

  const emptyLabel = loading ? "Loading users..." : "No users found."

  return (
    <Stack gap="xs" className={cn("users-select", className)}>
      <Combobox
        items={options}
        multiple={isMultiple}
        value={isMultiple ? selectedOptions : selectedOption ?? null}
        onValueChange={handleValueChange}
        itemToStringLabel={(item) => item.label}
        isItemEqualToValue={(item, selected) => item.id === selected.id}
        disabled={disabled}
      >
        {isMultiple ? (
          <ComboboxChips ref={anchor} className="users-select__chips">
            <ComboboxValue>
              {(selected) =>
                Array.isArray(selected)
                  ? selected.map((item) => (
                      <ComboboxChip key={item.id}>{item.label}</ComboboxChip>
                    ))
                  : null
              }
            </ComboboxValue>
            <ComboboxChipsInput placeholder={placeholder} disabled={disabled} />
          </ComboboxChips>
        ) : (
          <div ref={anchor}>
            <ComboboxInput
              placeholder={placeholder}
              disabled={disabled}
              value={inputValue}
              onChange={(event) => {
                const nextValue = event.target.value
                setInputValue(nextValue)
                if (!nextValue) onValueChange(null)
              }}
            />
          </div>
        )}
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>{emptyLabel}</ComboboxEmpty>
          <ComboboxList>
            <ComboboxCollection>
              {(item: UserOption) => (
                <ComboboxItem key={item.id} value={item}>
                  <Text size="sm">{item.label}</Text>
                </ComboboxItem>
              )}
            </ComboboxCollection>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {error ? <Text size="xs" variant="muted">{error}</Text> : null}
    </Stack>
  )
}
