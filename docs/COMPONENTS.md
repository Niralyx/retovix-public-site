# What exists

Written by `node scripts/index-components.mjs`; do not edit. Reuse before writing.
Props: `node scripts/index-components.mjs DataTable` prints them from the code.

## Components

- `@/components/form` FormSubmitError, Form, FormActions, FormField, FormSection, RepeatableFields
- `@/components/layout/logo` AppLogo
- `@/components/ui/alert` Alert
- `@/components/ui/badge` Badge
- `@/components/ui/button` Button, IconButton
- `@/components/ui/dropdown-menu` DropdownMenu
- `@/components/ui/fields` FieldShell, CheckboxBox, Checkbox, CheckboxGroup, RadioGroup, Switch, DateControl, DatePicker, DateRangePicker, DateTimePicker, MonthPicker, YearPicker, TimePicker, AddressFields, CitySelect, CountrySelect, CountryMultiSelect, PhoneInput, StateSelect, CurrencyInput, NumberInput, PercentInput, Rating, Slider, RangeSlider, ColorPicker, Dropdown, Combobox, MultiDropdown, TransferList, TreeSelect, TimezoneSelect, CurrencySelect, LanguageSelect, EmailInput, InlineEdit, Input, MaskedInput, OtpInput, PasswordInput, SearchInput, Chip, TagsInput, Textarea, FileUpload, ImageUpload, AvatarUpload, SignaturePad
- `@/components/ui/loader` PageLoader, SectionLoader, LoadingOverlay, TopProgressBar, Progress, Spinner
- `@/components/ui/toast` Toaster

## Hooks

- `@/hooks` useField, usePopup, useTimeOptions, useClipboard, useControllableState, useDebouncedCallback, useDelayedLoading, useDisclosure, useKeyboardShortcut, useLocalStorage, useMergedRefs, useOnlineStatus, useStableCallback, useStepper, useUrlState

## Utils and lib

- `@/lib/cn` cn
- `@/lib/lazy` retryImport, isChunkError
- `@/lib/locations` countryName, getCountryOptions, getStateOptions
- `@/lib/phone` isValidPhone
- `@/lib/query-client` shouldRetry, queryClient
- `@/utils/csv` toCsv, downloadText
- `@/utils/date` toIso, parts, isValidIso, todayIso, daysInMonth, addDays, addMonths, weekday, startOfMonth, formatIso, formatTyped, typedPlaceholder, parseTyped
- `@/utils/dom` setNativeValue
- `@/utils/format-file-size` formatFileSize

## Features

- `@/features/auth`
- `@/features/organization`
