!macro NSIS_HOOK_POSTUNINSTALL
  ; An in-place update must preserve the user's startup preference.
  ${If} $UpdateMode <> 1
    DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "bongoStonks"
  ${EndIf}
!macroend
